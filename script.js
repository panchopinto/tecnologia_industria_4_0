const fertilizer = document.getElementById('fertilizer');
const temperature = document.getElementById('temperature');
const humidity = document.getElementById('humidity');
const ph = document.getElementById('ph');
const plantType = document.getElementById('plantType');

const fertilizerValue = document.getElementById('fertilizerValue');
const temperatureValue = document.getElementById('temperatureValue');
const humidityValue = document.getElementById('humidityValue');
const phValue = document.getElementById('phValue');

const growthIndex = document.getElementById('growthIndex');
const cropState = document.getElementById('cropState');
const concentration = document.getElementById('concentration');
const recommendation = document.getElementById('recommendation');
const insightText = document.getElementById('insightText');
const statusBadge = document.getElementById('statusBadge');
const meterFill = document.getElementById('meterFill');
const plantStem = document.getElementById('plantStem');
const plantLeaves = document.getElementById('plantLeaves');
const plantEmoji = document.getElementById('plantEmoji');

const barFertilizer = document.getElementById('barFertilizer');
const barTemperature = document.getElementById('barTemperature');
const barHumidity = document.getElementById('barHumidity');
const barPh = document.getElementById('barPh');

const simulateBtn = document.getElementById('simulateBtn');
const resetBtn = document.getElementById('resetBtn');

const plantProfiles = {
  lechuga: { tempMin: 16, tempMax: 22, humMin: 60, humMax: 80, fertIdeal: 10, phMin: 5.5, phMax: 6.5, emoji: '🥬' },
  tomate: { tempMin: 20, tempMax: 28, humMin: 55, humMax: 75, fertIdeal: 14, phMin: 5.8, phMax: 6.8, emoji: '🍅' },
  albahaca: { tempMin: 18, tempMax: 27, humMin: 50, humMax: 70, fertIdeal: 9, phMin: 5.5, phMax: 6.5, emoji: '🌿' },
  frutilla: { tempMin: 16, tempMax: 24, humMin: 60, humMax: 75, fertIdeal: 12, phMin: 5.5, phMax: 6.8, emoji: '🍓' }
};

function syncLabels() {
  fertilizerValue.textContent = `${fertilizer.value} g`;
  temperatureValue.textContent = `${temperature.value} °C`;
  humidityValue.textContent = `${humidity.value} %`;
  phValue.textContent = `${Number(ph.value).toFixed(1)}`;
  plantEmoji.textContent = plantProfiles[plantType.value].emoji;
}

function scoreRange(value, min, max) {
  if (value >= min && value <= max) return 100;
  const distance = value < min ? min - value : value - max;
  return Math.max(0, 100 - distance * 18);
}

function scoreIdeal(value, ideal) {
  const distance = Math.abs(value - ideal);
  return Math.max(0, 100 - distance * 12);
}

function simulate() {
  const plant = plantProfiles[plantType.value];
  const fert = Number(fertilizer.value);
  const temp = Number(temperature.value);
  const hum = Number(humidity.value);
  const phValueNum = Number(ph.value);

  const fertScore = scoreIdeal(fert, plant.fertIdeal);
  const tempScore = scoreRange(temp, plant.tempMin, plant.tempMax);
  const humScore = scoreRange(hum, plant.humMin, plant.humMax);
  const phScore = scoreRange(phValueNum, plant.phMin, plant.phMax);

  const result = Math.round((fertScore * 0.30) + (tempScore * 0.25) + (humScore * 0.25) + (phScore * 0.20));
  const conc = (fert / 10).toFixed(2);

  let state = '';
  let stateClass = '';
  let rec = '';
  let insight = '';

  if (result >= 75) {
    state = 'Óptimo';
    stateClass = 'ok';
    rec = 'Mantener condiciones';
    insight = `La combinación actual favorece el crecimiento de ${plantType.value}. Los valores están cerca del rango ideal y el sistema podría implementarse como recomendación automática en un panel agrícola.`;
  } else if (result >= 45) {
    state = 'Lento';
    stateClass = 'warn';
    rec = 'Ajustar variables';
    insight = `La planta podría crecer, pero no en condiciones ideales. Conviene revisar el equilibrio entre fertilizante, temperatura, humedad y pH para optimizar el proceso.`;
  } else {
    state = 'Riesgoso';
    stateClass = 'danger';
    rec = 'Corregir urgentemente';
    insight = `La mezcla o el ambiente simulado puede provocar un crecimiento deficiente o incluso daño en la planta. Este escenario sirve para discutir cómo una mala decisión afecta un sistema productivo real.`;
  }

  growthIndex.textContent = result;
  cropState.textContent = state;
  concentration.textContent = `${conc} g/L`;
  recommendation.textContent = rec;
  insightText.textContent = insight;
  statusBadge.textContent = state;
  statusBadge.className = `status ${stateClass}`;

  meterFill.style.width = `${result}%`;
  plantStem.style.height = `${50 + result * 1.1}px`;

  if (result >= 75) {
    plantLeaves.style.transform = 'scale(1.25)';
    plantLeaves.style.opacity = '1';
  } else if (result >= 45) {
    plantLeaves.style.transform = 'scale(1)';
    plantLeaves.style.opacity = '.9';
  } else {
    plantLeaves.style.transform = 'scale(.8) rotate(-10deg)';
    plantLeaves.style.opacity = '.65';
  }

  plantLeaves.style.bottom = `${90 + result * 0.9}px`;

  barFertilizer.style.width = `${(fert / 30) * 100}%`;
  barTemperature.style.width = `${((temp - 5) / 30) * 100}%`;
  barHumidity.style.width = `${hum}%`;
  barPh.style.width = `${((phValueNum - 3) / 6) * 100}%`;
}

function resetSimulation() {
  plantType.value = 'lechuga';
  fertilizer.value = 10;
  temperature.value = 20;
  humidity.value = 70;
  ph.value = 6.0;
  growthIndex.textContent = '0';
  cropState.textContent = 'Sin evaluar';
  concentration.textContent = '0 g/L';
  recommendation.textContent = 'Aún no hay';
  insightText.textContent = 'Ajusta las variables y presiona “Simular crecimiento” para generar el análisis.';
  statusBadge.textContent = 'Esperando simulación';
  statusBadge.className = 'status neutral';
  meterFill.style.width = '0%';
  plantStem.style.height = '80px';
  plantLeaves.style.transform = 'scale(1)';
  plantLeaves.style.opacity = '1';
  plantLeaves.style.bottom = '120px';
  barFertilizer.style.width = '0%';
  barTemperature.style.width = '0%';
  barHumidity.style.width = '0%';
  barPh.style.width = '0%';
  syncLabels();
}

[fertilizer, temperature, humidity, ph, plantType].forEach(el => {
  el.addEventListener('input', syncLabels);
});

simulateBtn.addEventListener('click', simulate);
resetBtn.addEventListener('click', resetSimulation);

syncLabels();
