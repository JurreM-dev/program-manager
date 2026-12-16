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
}