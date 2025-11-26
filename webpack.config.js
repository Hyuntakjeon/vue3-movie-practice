//import
//path : NodeJS에서 파일 및 디렉토리 경로 작업을 위한 전역모듈

const path = require("path");
const HtmlPlugin = require("html-webpack-plugin");
const CopyPlugin = require("copy-webpack-plugin");
const { VueLoaderPlugin } = require("vue-loader");
// 이파일은 node js 환경에서 작성한다.
//export
module.exports = {
  //파일을 읽어들이기 시작하는 진입점 설정
  //webpack js파일을 진입점으로 보통 설정한다
  entry: "./src/main.js",
  resolve: {
    extensions: [".js", ".vue"],
    //경로별칭
    alias: {
      "~": path.resolve(__dirname, "src"),
      assets: path.resolve(__dirname, "src/assets"),
    },
  },
  //결과물(번들)을 반환하는 설정
  output: {
    //path는 절대경로가 필요하다.
    // path: path.resolve(__dirname, 'dist'),
    //resolve는 첫번째인수와 두번째인수 의경로를 합쳐주는 역할을한다.
    //dirname 해당파일이 있는 경로를 의미한다
    // filename: 'main.js',
    clean: true,
    //clean옵션은 전에있던 빌드파일을 제거해준다.
    // path: path.resolve(__dirname, 'dist'),
    // filename: 'main.js',
    // 위 2가지 옵션을 설정하지않아도 그대로 빌드가 된다.
  },
  module: {
    rules: [
      {
        test: /\.vue$/,
        use: ["vue-loader"],
      },
      {
        test: /\.s?css$/,
        use: [
          "vue-style-loader",
          "css-loader",
          "postcss-loader",
          "sass-loader",
        ],
      },
      {
        test: /\.js$/,
        use: ["babel-loader"],
      },
      {
        test: /\.(png|jpe?g|gif|webp)$/,
        use: ["file-loader"],
      },
    ],
  },
  //번들링 후 결과물의 처리 방식 등 다양한 플러그인들을 설정
  plugins: [
    new HtmlPlugin({
      template: "./index.html",
    }),
    new CopyPlugin({
      patterns: [{ from: "static" }],
    }),
    new VueLoaderPlugin(),
  ],
  devServer: {
    host: "localhost",
  },
};
