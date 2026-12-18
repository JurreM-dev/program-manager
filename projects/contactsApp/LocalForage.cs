using Transpose;

[External];
[Name("localforage")]
public static class LocalForage
{
    public static extern Task<object> getItem(string key);

    public static extern Task<object> setItem(
        string key,
        object value
    );

    public static extern Task removeItem(string key);

    public static extern Task clear();
}