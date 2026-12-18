using Transpose;
using System.Threading.Tasks;
using System.Collections.Generic;
using ContactsApp.Contacts;

[External]
[Name("localforage")]
public static class LocalForage
{
    public static extern Task<string> getItem(string key);

    public static extern Task<object> setItem(
        string key,
        object value
    );

    public static extern Task removeItem(string key);

    public static extern Task clear();
}

[External]
[Name("JSON")]
public static class BrowserJSON
{
    public static extern string stringify(object value);

    public static extern Contact[] parse(string value);
}