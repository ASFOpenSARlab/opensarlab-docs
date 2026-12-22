function render({ model, el }) {
  const name = "cookieWarningSeen";
  if (document.cookie.split("; ").some(c => c.startsWith(name + "="))) return;

  const box = document.createElement("div");
  box.setAttribute("role", "alertdialog");
  box.setAttribute("aria-label", "Warning");
  box.style.cssText = `
    position: fixed; bottom: 20px; left: 50%; transform: translateX(-50%);
    width: min(90vw, 420px); box-sizing: border-box; padding: 16px 20px;
    background: #fff8e1; color: #333; border: 1px solid #f0b429;
    border-radius: 8px; box-shadow: 0 4px 16px rgba(0,0,0,.2);
    font-family: system-ui, sans-serif; z-index: 9999;
  `;

  const message = document.createElement("p");
  const learnMoreLink = document.createElement('a');

  learnMoreLink.href = "https://cookiesandyou.com/";
  learnMoreLink.textContent = 'Learn more';
  learnMoreLink.target = '_blank'; // Optional: opens link in a new tab

  message.append("⚠️ This website uses cookies to ensure you get the best experience on our website. ", learnMoreLink);
  message.style.margin = "0 0 12px";

  const button = document.createElement("button");
  button.type = "button";
  button.textContent = "Got it";
  button.style.cssText = `
    display: block; margin-left: auto; padding: 8px 16px; cursor: pointer;
    background: #333; color: #fff; border: 0; border-radius: 4px;
  `;

  button.addEventListener("click", () => {
    document.cookie = `${name}=true; max-age=${60 * 60 * 24 * 365}; path=/; SameSite=Lax`;
    box.remove();
  });

  box.append(message, button);
  document.body.appendChild(box);
}

export default { render };