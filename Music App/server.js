require('dotenv').config();
const express = require('express');
const path = require('path');
const cors = require('cors');

const app = express();
app.use(cors());
app.use(express.json());
app.use(express.static('public'));

const scientificDictionary = {
  chemistry: {
    love: ["chemical bond", "covalent attraction", "molecular fusion"],
    heart: ["nucleus", "central atom", "reaction core"],
    pain: ["exothermic release", "bond dissociation", "oxidation"],
    hope: ["catalyst", "activation energy", "equilibrium shift"],
    light: ["phosphorescence", "chemiluminescence"],
    energy: ["reaction enthalpy", "free energy"],
    bond: ["covalent bond", "ionic bond", "hydrogen bond"]
  },
  physics: {
    love: ["quantum entanglement", "gravitational pull", "electromagnetic force"],
    life: ["energy conservation", "wave function", "relativistic journey"],
    time: ["space-time continuum", "temporal dimension", "quantum clock"],
    dream: ["superposition state", "parallel universe", "quantum leap"],
    energy: ["kinetic energy", "potential energy", "thermal energy"],
    light: ["photon stream", "electromagnetic wave"]
  },
  math: {
    love: ["infinite series", "asymptotic approach", "limitless function"],
    together: ["integral union", "set intersection", "vector addition"],
    chaos: ["chaotic attractor", "fractal pattern", "non-linear dynamics"],
    beauty: ["golden ratio", "elegant proof", "harmonic sequence"],
    growth: ["exponential curve", "logarithmic scale", "fibonacci sequence"],
    forever: ["infinite limit", "never-ending sequence"]
  }
};

const symbolMapping = {
  chemistry: {
    love: "☣️", heart: "⚛️", energy: "ΔH", change: "→",
    bond: "≡", reaction: "⇌", electron: "e⁻", light: "hν"
  },
  physics: {
    energy: "E=mc²", light: "c", quantum: "Ψ", infinity: "∞",
    gravity: "G", time: "Δt", space: "Δx", force: "F=ma"
  },
  math: {
    infinity: "∞", equals: "=", sum: "Σ", integral: "∫",
    pi: "π", root: "√", delta: "Δ", derivative: "d/dx"
  }
};

class ScienceLyricGenerator {
  generateLyrics(theme, topic, lines = 4) {
    const lyrics = [];
    const themeDict = scientificDictionary[theme] || {};
    const symbols = symbolMapping[theme] || {};

    const templates = [
      `Our ${this.getRandom(themeDict[topic] || [topic])} shines so bright`,
      `Like ${this.getRandom(themeDict[topic] || [topic])} in the night`,
      `Through ${this.getRandom(themeDict[topic] || [topic])} we find our way`,
      `Your ${this.getRandom(themeDict[topic] || [topic])} makes me stay`,
      `We're ${this.getRandom(themeDict[topic] || [topic])}, you and I`,
      `Under ${this.getRandom(themeDict.light || ['light'])} in the sky`,
      `This ${this.getRandom(themeDict.energy || ['energy'])} can't be denied`,
      `Our ${this.getRandom(themeDict.bond || ['bond'])} is certified`
    ];

    for (let i = 0; i < lines; i++) {
      let line = this.getRandom(templates);
      line = this.addSymbols(line, symbols);
      lyrics.push(line);
    }

    return lyrics.join('\n');
  }

  addSymbols(line, symbols) {
    let enhancedLine = line;
    Object.entries(symbols).forEach(([word, symbol]) => {
      const regex = new RegExp(`\\b${word}\\b`, 'gi');
      enhancedLine = enhancedLine.replace(regex, symbol);
    });
    return enhancedLine;
  }

  getRandom(array) {
    return array[Math.floor(Math.random() * array.length)];
  }
}

const lyricGenerator = new ScienceLyricGenerator();

app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

app.post('/api/generate-lyrics', (req, res) => {
  const { theme, topic, lines } = req.body;
  
  try {
    const lyrics = lyricGenerator.generateLyrics(theme, topic, lines);
    res.json({
      success: true,
      lyrics,
      theme,
      topic
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: 'Failed to generate lyrics'
    });
  }
});

app.get('/api/themes', (req, res) => {
  res.json({
    themes: Object.keys(scientificDictionary)
  });
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});