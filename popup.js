const colorBlock = document.getElementById('color-block');
const colorInput = document.getElementById('color-input');
const btnPick = document.getElementById('btn-pick');
const btnCopy = document.getElementById('btn-copy');
const autoCopyCheckbox = document.getElementById('auto-copy');
const copyStatus = document.getElementById('copy-status');

// Variables de estado con valores por defecto
let currentColorHex = '#FFFFFF';
let currentFormat = 'hex'; 

// --- RECUPERAR DATOS AL ABRIR ---
document.addEventListener('DOMContentLoaded', () => {
  // Pedimos al navegador si tiene datos guardados
  chrome.storage.local.get(['savedColor', 'savedFormat'], (result) => {
    if (result.savedColor) currentColorHex = result.savedColor;
    if (result.savedFormat) {
      currentFormat = result.savedFormat;
      // Actualizamos visualmente la pestaña correcta
      document.querySelector('.tab-btn.active').classList.remove('active');
      document.querySelector(`[data-tab="${currentFormat}"]`).classList.add('active');
    }
    // Actualizamos la interfaz sin forzar auto-copiado al iniciar
    updateUI(false);
  });
});

function hexToRgb(hex) {
  const result = /^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(hex);
  if (result) {
    const r = parseInt(result[1], 16);
    const g = parseInt(result[2], 16);
    const b = parseInt(result[3], 16);
    return `rgb(${r}, ${g}, ${b})`;
  }
  return hex;
}

function getFormattedColor() {
  return currentFormat === 'rgb' ? hexToRgb(currentColorHex) : currentColorHex;
}

function copyToClipboard(text) {
  navigator.clipboard.writeText(text).then(() => {
    copyStatus.style.opacity = '1';
    setTimeout(() => { copyStatus.style.opacity = '0'; }, 1500);
  });
}

function updateUI(isNewSelection = false) {
  colorBlock.style.backgroundColor = currentColorHex;
  
  const displayColor = getFormattedColor();
  colorInput.value = displayColor;

  // --- GUARDAR DATOS EN MEMORIA ---
  chrome.storage.local.set({
    savedColor: currentColorHex,
    savedFormat: currentFormat
  });

  if (isNewSelection && autoCopyCheckbox.checked) {
    copyToClipboard(displayColor);
  }
}

// --- EVENTOS ---

btnPick.addEventListener('click', async () => {
  if (!window.EyeDropper) {
    colorInput.value = 'No soportado';
    return;
  }

  const eyeDropper = new EyeDropper();
  try {
    const result = await eyeDropper.open();
    currentColorHex = result.sRGBHex.toUpperCase();
    updateUI(true); 
  } catch (error) {
    console.log('Selección cancelada');
  }
});

btnCopy.addEventListener('click', () => {
  copyToClipboard(colorInput.value);
});

document.querySelectorAll('.tab-btn').forEach(btn => {
  btn.addEventListener('click', (e) => {
    document.querySelector('.tab-btn.active').classList.remove('active');
    e.target.classList.add('active');
    
    currentFormat = e.target.getAttribute('data-tab');
    updateUI(false); 
  });
});