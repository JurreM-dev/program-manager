namespace UIMaker;

using Transpose.Core;
using static Transpose.Core.dom;

public static class UI
{
    public static void text(string content, HTMLElement parent = null)
    {
        var p = document.createElement("p");
        p.textContent = content;
        var target = parent;
        if (target == null)
        {
            target = document.body;
        }
        target.appendChild(p);
    }

    public static void btn(string content, HTMLElement parent = null)
    {
        var btn = document.createElement("button");
        btn.textContent = content;
        var target = parent;
        if (target == null)
        {
            target = document.body;
        }
        target.appendChild(btn);
    }

    public static HTMLElement div(HTMLElement parent = null) {
        var div = document.createElement("div");
        var target = parent;
        if (target == null)
        {
            target = document.body;
        }
        target.appendChild(div);
        return div;
    }
}