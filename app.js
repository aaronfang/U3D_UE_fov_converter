const directionEl = document.querySelector('#direction');
const aspectPresetEl = document.querySelector('#aspectPreset');
const inputFovEl = document.querySelector('#inputFov');
const aspectWidthEl = document.querySelector('#aspectWidth');
const aspectHeightEl = document.querySelector('#aspectHeight');
const inputLabelEl = document.querySelector('#inputLabel');
const outputLabelEl = document.querySelector('#outputLabel');
const outputFovEl = document.querySelector('#outputFov');
const copyButtonEl = document.querySelector('#copyButton');

const labels = {
  'unity-to-unreal': {
    input: 'Unity 垂直 FOV',
    output: 'Unreal 水平 FOV',
  },
  'unreal-to-unity': {
    input: 'Unreal 水平 FOV',
    output: 'Unity 垂直 FOV',
  },
};

function degToRad(degrees) {
  return degrees * Math.PI / 180;
}

function radToDeg(radians) {
  return radians * 180 / Math.PI;
}

function verticalToHorizontal(verticalFovDegrees, aspectRatio) {
  return radToDeg(2 * Math.atan(Math.tan(degToRad(verticalFovDegrees) / 2) * aspectRatio));
}

function horizontalToVertical(horizontalFovDegrees, aspectRatio) {
  return radToDeg(2 * Math.atan(Math.tan(degToRad(horizontalFovDegrees) / 2) / aspectRatio));
}

function getAspectRatio() {
  const width = Number(aspectWidthEl.value);
  const height = Number(aspectHeightEl.value);

  if (!Number.isFinite(width) || !Number.isFinite(height) || width <= 0 || height <= 0) {
    return null;
  }

  return width / height;
}

function syncAspectInputsFromPreset() {
  const preset = aspectPresetEl.value;

  if (preset === 'custom') {
    aspectWidthEl.disabled = false;
    aspectHeightEl.disabled = false;
    return;
  }

  const ratio = Number(preset);
  const presetSizes = {
    '1.7777777778': [16, 9],
    '1.3333333333': [4, 3],
    '1.6': [16, 10],
    '2.3333333333': [21, 9],
    '1': [1, 1],
  };
  const [width, height] = presetSizes[preset] ?? [ratio, 1];

  aspectWidthEl.value = width;
  aspectHeightEl.value = height;
  aspectWidthEl.disabled = true;
  aspectHeightEl.disabled = true;
}

function markCustomAspect() {
  aspectPresetEl.value = 'custom';
  aspectWidthEl.disabled = false;
  aspectHeightEl.disabled = false;
}

function calculate() {
  const direction = directionEl.value;
  const fov = Number(inputFovEl.value);
  const aspectRatio = getAspectRatio();
  const currentLabels = labels[direction];

  inputLabelEl.textContent = currentLabels.input;
  outputLabelEl.textContent = currentLabels.output;

  if (!Number.isFinite(fov) || fov <= 0 || fov >= 180 || aspectRatio === null) {
    outputFovEl.textContent = '无效输入';
    copyButtonEl.disabled = true;
    return;
  }

  const result = direction === 'unity-to-unreal'
    ? verticalToHorizontal(fov, aspectRatio)
    : horizontalToVertical(fov, aspectRatio);

  outputFovEl.textContent = `${result.toFixed(2)}°`;
  copyButtonEl.disabled = false;
}

async function copyResult() {
  const text = outputFovEl.textContent.replace('°', '');

  if (!text || text === '无效输入') {
    return;
  }

  await navigator.clipboard.writeText(text);
  const oldText = copyButtonEl.textContent;
  copyButtonEl.textContent = '已复制';
  window.setTimeout(() => {
    copyButtonEl.textContent = oldText;
  }, 900);
}

directionEl.addEventListener('change', calculate);
aspectPresetEl.addEventListener('change', () => {
  syncAspectInputsFromPreset();
  calculate();
});
inputFovEl.addEventListener('input', calculate);
aspectWidthEl.addEventListener('input', () => {
  markCustomAspect();
  calculate();
});
aspectHeightEl.addEventListener('input', () => {
  markCustomAspect();
  calculate();
});
copyButtonEl.addEventListener('click', copyResult);

syncAspectInputsFromPreset();
calculate();
