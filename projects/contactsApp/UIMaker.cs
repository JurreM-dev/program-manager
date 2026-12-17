namespace UIMaker;

using Transpose.Core;
using static Transpose.Core.dom;

public static class UI
{
    public static HTMLElement text(string content, HTMLElement parent = null)
    {
        var p = document.createElement("p");
        p.textContent = content;
        var target = parent;
        if (target == null)
        {
            target = document.body;
        }
        target.appendChild(p);
        return p;
    }

    public static HTMLElement btn(string content, HTMLElement parent = null)
    {
        var btn = document.createElement("button");
        btn.textContent = content;
        var target = parent;
        if (target == null)
        {
            target = document.body;
        }
        target.appendChild(btn);
        return btn;
    }

    public static HTMLInputElement input(string placeHolder = null, bool spellcheck = true, HTMLElement parent = null)
    {
        var input = (HTMLInputElement)document.createElement("input");
        var example = placeHolder;
        if (example == null)
        {
            example = "";
        }
        input.setAttribute("spellcheck", spellcheck ? "true" : "false");
        input.setAttribute("placeholder", example);
        var target = parent;
        if (target == null)
        {
            target = document.body;
        }
        target.appendChild(input);
        return input;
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

    public static HTMLElement header(string content, int level, HTMLElement parent = null) {
        if(level < 1 || level > 6) {
            return null;
        }
        var header = document.createElement($"h{level}");
        header.textContent = content;
        var target = parent;
        if (target == null)
        {
            target = document.body;
        }
        target.appendChild(header);
        return header;
    }
}