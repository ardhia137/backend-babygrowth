const tf = require('@tensorflow/tfjs-node')
const path = require('path');
async function loadModel() {
    const modelPath = path.resolve(__dirname, '../model_ai/model.json');
    return tf.loadLayersModel(`file://${modelPath}`);
}
module.exports = loadModel
