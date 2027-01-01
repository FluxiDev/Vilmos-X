(() => {
  const GROQ_ENDPOINT = "https://api.groq.com/openai/v1/chat/completions";
  const KEY_STORAGE = "vilmosx_groq_api_key";
  const MODEL_STORAGE = "vilmosx_model";
  const MODEL_IDS = new Set(["openai/gpt-oss-20b", "openai/gpt-oss-120b", "qwen/qwen3.8-27b"]);

  const page = document.body.dataset.page;
  if (page !== "chat") return;

  const dialog = document.querySelector("#settings-dialog");
  const keyInput = document.querySelector("#api-key-input");
  const modelSelect = document.querySelector("#model-select");
  const form = document.querySelector("#chat-form");
  const input = document.querySelector("#message-input");
  const list = document.querySelector("#message-list");
  const welcome = document.querySelector("#welcome-state");
  const sendButton = form.querySelector("button[type='submit']");
  const messages = [];
  let busy = false;

  modelSelect.value = MODEL_IDS.has(sessionStorage.getItem(MODEL_STORAGE)) ? sessionStorage.getItem(MODEL_STORAGE) : "openai/gpt-oss-20b";
  modelSelect.addEventListener("change", () => sessionStorage.setItem(MODEL_STORAGE, modelSelect.value));

  const showToast = (message) => {
    document.querySelector(".key-toast")?.remove();
    const toast = document.createElement("div");
    toast.className = "key-toast";
    toast.setAttribute("role", "status");
    toast.textContent = message;
    document.body.append(toast);
    window.setTimeout(() => toast.remove(), 4200);
  };

  const openSettings = () => {
    keyInput.value = sessionStorage.getItem(KEY_STORAGE) || "";
    if (typeof dialog.showModal === "function") dialog.showModal();
    else showToast("A kulcs beállításához használj egy modern böngészőt.");
    window.setTimeout(() => keyInput.focus(), 50);
  };
  document.querySelector("#open-settings").addEventListener("click", openSettings);
  document.querySelector("#save-key").addEventListener("click", () => {
    const key = keyInput.value.trim();
    if (!key) {
      keyInput.focus();
      showToast("Illeszd be a Groq API-kulcsodat a folytatáshoz.");
      return;
    }
    sessionStorage.setItem(KEY_STORAGE, key);
    dialog.close();
    showToast("A Groq-kulcs erre a böngészőlapra mentve.");
    if (!input.value.trim() && messages.length === 0) input.focus();
  });
  document.querySelector("#remove-key").addEventListener("click", () => {
    sessionStorage.removeItem(KEY_STORAGE);
    keyInput.value = "";
    dialog.close();
    showToast("A Groq API-kulcs törölve ebből a munkamenetből.");
  });
  document.querySelector("#toggle-key").addEventListener("click", (event) => {
    const visible = keyInput.type === "password";
    keyInput.type = visible ? "text" : "password";
    event.currentTarget.textContent = visible ? "Elrejt" : "Mutat";
  });

  const addMessage = (role, content, options = {}) => {
    welcome.hidden = true;
    const article = document.createElement("article");
    article.className = `message ${role}${options.error ? " error" : ""}`;
    const avatar = document.createElement("div");
    avatar.className = "message-avatar";
    avatar.setAttribute("aria-hidden", "true");
    avatar.textContent = role === "user" ? "Te" : "X";
    const body = document.createElement("div");
    body.className = "message-body";
    if (options.loading) {
      body.innerHTML = '<div class="message-meta">Vilmos X gondolkodik…</div><div class="typing-indicator" aria-label="Válasz készül"><i></i><i></i><i></i></div>';
      article.setAttribute("aria-label", "Válasz készül");
    } else {
      const meta = document.createElement("div");
      meta.className = "message-meta";
      meta.textContent = options.error ? "Kapcsolódási hiba" : role === "user" ? "Te" : "Vilmos X";
      const text = document.createElement("div");
      text.textContent = content;
      body.append(meta, text);
    }
    if (role === "user") article.append(body, avatar);
    else article.append(avatar, body);
    list.append(article);
    scrollToBottom();
    return article;
  };

  const scrollToBottom = () => {
    const conversation = document.querySelector("#conversation");
    conversation.scrollTop = conversation.scrollHeight;
  };

  const explainError = async (response) => {
    let detail = "";
    try {
      const payload = await response.json();
      detail = payload?.error?.message || "";
    } catch { /* use the friendly fallback below */ }
    if (response.status === 401) return "A Groq-kulcs nem érvényes. Ellenőrizd a kulcsot a beállításoknál.";
    if (response.status === 429) return "Most elérted a Groq Free használati keretét. Várj egy kicsit, vagy próbáld újra később.";
    if (response.status === 400) return detail || "Ez a modell most nem fogadta el a kérést. Válassz egy másik modellt, és próbáld újra.";
    if (response.status === 403) return "A kulcshoz nem tartozik hozzáférés ehhez a modellhez. Ellenőrizd a Groq Console beállításait.";
    return detail || `A Groq API hibát jelzett (${response.status}). Próbáld újra később.`;
  };

  const submitMessage = async (rawText) => {
    const content = rawText.trim();
    if (!content || busy) return;
    const key = sessionStorage.getItem(KEY_STORAGE);
    if (!key) {
      input.value = content;
      openSettings();
      return;
    }

    input.value = "";
    input.style.height = "auto";
    addMessage("user", content);
    messages.push({ role: "user", content });
    busy = true;
    sendButton.disabled = true;
    const loading = addMessage("assistant", "", { loading: true });

    try {
      const response = await fetch(GROQ_ENDPOINT, {
        method: "POST",
        headers: { "Authorization": `Bearer ${key}`, "Content-Type": "application/json" },
        body: JSON.stringify({
          model: modelSelect.value,
          messages: [{ role: "system", content: "A neved Vilmos X. Magyarul válaszolj, hacsak a felhasználó más nyelvet nem kér. Légy segítőkész, világos és természetes hangú. Ha valamit nem tudsz biztosan, mondd el röviden." }, ...messages],
          temperature: 0.7,
          max_tokens: 1200
        })
      });
      if (!response.ok) throw new Error(await explainError(response));
      const result = await response.json();
      const answer = result?.choices?.[0]?.message?.content?.trim();
      if (!answer) throw new Error("A modell most nem küldött választ. Próbáld meg újra.");
      messages.push({ role: "assistant", content: answer });
      loading.remove();
      addMessage("assistant", answer);
    } catch (error) {
      loading.remove();
      const reason = error instanceof TypeError
        ? "Nem sikerült elérni a Groq API-t. Ellenőrizd az internetkapcsolatot, majd próbáld újra."
        : error.message;
      messages.pop();
      addMessage("assistant", reason, { error: true });
    } finally {
      busy = false;
      sendButton.disabled = false;
      input.focus();
    }
  };

  form.addEventListener("submit", (event) => {
    event.preventDefault();
    submitMessage(input.value);
  });
  input.addEventListener("input", () => {
    input.style.height = "auto";
    input.style.height = `${Math.min(input.scrollHeight, 160)}px`;
  });
  input.addEventListener("keydown", (event) => {
    if (event.key === "Enter" && !event.shiftKey) {
      event.preventDefault();
      form.requestSubmit();
    }
  });
  document.querySelectorAll("[data-prompt]").forEach((button) => {
    button.addEventListener("click", () => submitMessage(button.dataset.prompt));
  });
  document.querySelector("#new-chat").addEventListener("click", () => {
    messages.splice(0, messages.length);
    list.replaceChildren();
    welcome.hidden = false;
    input.value = "";
    input.style.height = "auto";
    input.focus();
  });
})();

