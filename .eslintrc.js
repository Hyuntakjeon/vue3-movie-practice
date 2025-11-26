module.exports = {
  env: {
    browser: true,
    node: true
  },
  extends: [
    //vue
    // 'plugin:vue3-essential', //Lv1
    'plugin:vue/vue3-strongly-recommended', //Lv2
    // 'plugin:vue3-recommended', //Lv3

    //js
    'eslint:recommended'
    //eslint에서 권장하는 코드규칙을 자바스크립트에 적용
  ],
  parserOptions: {
    parser: '@babel/eslint-parser'

  },
  rules: {
    "vue/html-closing-bracket-spacing": ["error", {
      "startTag": "never",
      "endTag": "never",
      "selfClosingTag": "always"
    }],
    "vue/html-self-closing": ["error", {
      "html": {
        "void": "always",
        "normal": "never",
        "component": "always"
      },
      "svg": "always",
      "math": "always"
    }]
  }
}