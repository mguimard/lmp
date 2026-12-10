
import HtmlWebpackPlugin from "html-webpack-plugin";
import path from "node:path";
import { fileURLToPath } from "node:url";
import webpack from "webpack";

const directory = path.dirname(fileURLToPath(import.meta.url));

export default (env, argv) => {

  const isProduction = argv.mode === "production";

  console.log("is production:", isProduction);

  return {
    mode: argv.mode,

    entry: "./src/app.js",

    output: {
      path: path.resolve(directory, "dist"),
      filename: "app.js",
      clean: true
    },

    devtool: "source-map",

    module: {
      rules: [
        {
          test: /\.js$/,
          exclude: /node_modules/,
          use: {
            loader: "babel-loader",
            options: {
              presets: [[
                "@babel/preset-env",
                {
                  debug: true,
                  targets: "> 0.5%, last 2 versions, Firefox ESR, not dead",
                  useBuiltIns: "usage",
                  corejs: "3"
                }
              ]]
            }
          }
        },
        {
          test: /\.ts$/,
          exclude: /node_modules/,
          use: {
            loader: "ts-loader",
              options: {
                transpileOnly: true,
                compilerOptions: { noEmit: false }
              }
            }
        },
        {
          test: /\.css$/,
          use: ["style-loader", "css-loader"]
        }
      ]
    },

    plugins: [
      new webpack.DefinePlugin({
        APP_PRODUCTION: JSON.stringify(isProduction),
        APP_BACKEND_URL: JSON.stringify(isProduction ? "https://my-taskflow-app.net/api" : "http://localhost:8000/api")
      }),
      new HtmlWebpackPlugin({
        template: "index.html",
        templateParameters: {
          domains: "http://domain1.com http://localhost:8080"
        }
      })
    ]
  };
};
