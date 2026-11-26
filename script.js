// ==========================================
// 1. BIO LINKS DATA & INTERACTION
// ==========================================
const bioItems = [
  { label: "DISCORD", value: "! 𝑜̄𝒿𝒾", copyText: "super_macy" },
  { label: "INSTAGRAM", value: "𝑜̄𝒿𝒾", url: "https://www.instagram.com/super._oji/" },
  { label: "GITHUB", value: "𝑜̄𝒿𝒾", url: "https://github.com/KingOji-dev" },
  { label: "ROBLOX", value: "𝑜̄𝒿𝒾", url: "https://www.roblox.com/users/156270618/profile" },
  { label: "TWITTER", value: "@𝑜̄𝒿𝒾", url: "https://x.com/oj1great" },
  { label: "COMMUNITY", value: "The Founding GPO", copyText: "In Progress" }
];

const bioListEl = document.getElementById("bio-links");
const toastEl = document.getElementById("toast-msg");
let toastTimeout = null;

function showToast(message) {
  toastEl.textContent = message;
  toastEl.classList.remove("opacity-0");
  toastEl.classList.add("opacity-100");
  clearTimeout(toastTimeout);
  toastTimeout = setTimeout(() => {
    toastEl.classList.remove("opacity-100");
    toastEl.classList.add("opacity-0");
  }, 2500);
}

function fallbackCopy(text) {
  const tempInput = document.createElement("textarea");
  tempInput.value = text;
  document.body.appendChild(tempInput);
  tempInput.select();
  try {
    document.execCommand("copy");
    showToast(`COPIED: ${text}`);
  } catch (err) {
    showToast("COPY FAILED");
  }
  document.body.removeChild(tempInput);
}

function copyToClipboard(text) {
  if (navigator.clipboard && window.isSecureContext) {
    navigator.clipboard.writeText(text)
      .then(() => showToast(`COPIED: ${text}`))
      .catch(() => fallbackCopy(text));
  } else {
    fallbackCopy(text);
  }
}

bioItems.forEach((item) => {
  const li = document.createElement("li");
  li.className = "bio-row";

  if (item.url) {
    li.innerHTML = `
      <a href="${item.url}" target="_blank" rel="noopener noreferrer" class="flex items-center justify-between py-3.5 px-1">
        <span class="row-label font-mono-code text-[10px] tracking-[0.16em] text-neutral-400 uppercase">${item.label}</span>
        <span class="row-value font-serif-display text-[17px] text-white">${item.value}</span>
      </a>
    `;
  } else {
    li.innerHTML = `
      <button type="button" class="w-full flex items-center justify-between py-3.5 px-1 text-left cursor-pointer">
        <span class="row-label font-mono-code text-[10px] tracking-[0.16em] text-neutral-400 uppercase">${item.label}</span>
        <span class="row-value font-serif-display text-[17px] text-white">${item.value}</span>
      </button>
    `;
    li.querySelector("button").addEventListener("click", () => {
      copyToClipboard(item.copyText || item.value);
    });
  }
  bioListEl.appendChild(li);
});

// Subtle Mouse Parallax on Arcane Sigil
const sigilContainer = document.getElementById("sigil-container");
document.addEventListener("mousemove", (e) => {
  const xRatio = (e.clientX / window.innerWidth - 0.5) * 14;
  const yRatio = (e.clientY / window.innerHeight - 0.5) * 14;
  sigilContainer.style.transform = `translate3d(${xRatio}px, ${yRatio}px, 0)`;
});

function triggerSigilPulse() {
  sigilContainer.classList.add("active-beat");
  setTimeout(() => sigilContainer.classList.remove("active-beat"), 350);
}

// ==========================================
// 2. YOUTUBE DIRECT AUDIO PLAYER (3 TRACKS)
// ==========================================
