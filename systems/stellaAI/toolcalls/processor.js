const callObj = {
  "open-file": (value) => {
    fileOpenRequest(value);
  },
};

export function handleTool(call, print) {
  if (typeof notification !== "function" || typeof mkdir !== "function") {
    print("current environment does not support tool calls");
    return;
  }
  const value = call[1];
  const id = call[0];

  console.log(call);

  if (callObj[id]) {
    callObj[id](value);
  } else {
    print(`inproper ai tool call ${id}`);
  }
}
