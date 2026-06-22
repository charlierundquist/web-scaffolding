let outerScript = "init set ^val to 0"

let innerScript = '<button _="on click increment ^val">This web component has been clicked ${^val} times.</button>'

_newComponent("web-component", outerScript, innerScript)