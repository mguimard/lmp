import path from 'node:path';
import { fileURLToPath } from 'node:url';

const directory = path.dirname(fileURLToPath(import.meta.url));

export default {
  entry: './src/app.js',
  output: {
    path: path.resolve(directory, 'dist'),
    filename: 'app.js',
    clean: true
  },
  devtool: 'source-map',
  module: {
    rules: [{
      test: /\.js$/,
      exclude: /node_modules/,
      use: {
        loader: 'babel-loader',
        options: {
          presets: [[
            '@babel/preset-env',
            {
              targets: '> 0.5%, last 2 versions, Firefox ESR, not dead',
              useBuiltIns: 'usage',
              corejs: '3'
            }
          ]]
        }
      }
    }]
  }
};