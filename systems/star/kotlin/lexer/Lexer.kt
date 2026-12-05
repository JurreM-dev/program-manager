package lexer

import kotlin.js.JsAny
import kotlin.js.JsExport

import help.call

typealias itemArray = MutableList<MutableMap<String, Any?>>
typealias item = MutableMap<String, Any?>

var whiteRegex = "\\s".toRegex()
var letterRegex = "[a-zA-Z]".toRegex()
val intRegex = "^\\d+$".toRegex()
val quote = "\""

fun tokenize(output: JsAny, source: String): itemArray {
    val tokens = mutableListOf<MutableMap<String, Any?>>()
    val chars: List<String> = source.chunked(1) 
    var current = 0
    while(current < chars.size) {
        val currentChar = chars[current]
        when {
            currentChar.matches(whiteRegex) -> {
                // Ignore whitespace
            }
            currentChar.matches(letterRegex) -> {
                var idString: String = ""
                idString += currentChar
                var nextIndex = current + 1
                while(nextIndex < chars.size && chars[nextIndex].matches(letterRegex)) {
                    idString += chars[nextIndex]
                    current++
                    nextIndex++ 
                }
                val token = mutableMapOf<String, Any?>(
                    "type" to "IDENTIFIER",
                    "value" to idString
                )
                tokens.add(token)
            }
            currentChar.matches(intRegex) -> {
                var numString = ""
                numString += currentChar
                var nextIndex = current + 1
                while(nextIndex < chars.size && chars[nextIndex].matches(intRegex)) {
                    numString += chars[nextIndex]
                    current++
                    nextIndex++ 
                }
                val token = mutableMapOf<String, Any?>(
                    "type" to "INTEGER",
                    "value" to numString.toInt()
                )
                tokens.add(token)
            }
            currentChar == quote -> {
                var string: String = ""
                var nextIndex = current + 1
                while(nextIndex < chars.size && chars[nextIndex] != quote) {
                    string += chars[nextIndex]
                    current++
                    nextIndex++ 
                }
                val token = mutableMapOf<String, Any?>(
                    "type" to "STRING",
                    "value" to string
                )
                current++
                tokens.add(token)
            }
            currentChar == "(" -> {
                val token = mutableMapOf<String, Any?>(
                    "type" to "LPAREN",
                    "value" to currentChar
                )
                tokens.add(token)
            }
            currentChar == ")" -> {
                val token = mutableMapOf<String, Any?>(
                    "type" to "RPAREN",
                    "value" to currentChar
                )
                tokens.add(token)
            }
            currentChar == "]" -> {
                val token = mutableMapOf<String, Any?>(
                    "type" to "RBRACKET",
                    "value" to currentChar
                )
                tokens.add(token)
            }
            currentChar == "[" -> {
                val token = mutableMapOf<String, Any?>(
                    "type" to "LBRACKET",
                    "value" to currentChar
                )
                tokens.add(token)
            }
            currentChar == "=" -> {
                if(chars[current + 1] == "=") {
                    val token = mutableMapOf<String, Any?>(
                        "type" to "EQUALCHECK",
                        "value" to "=="
                    )
                    tokens.add(token)
                    current++
                } else {
                    val token = mutableMapOf<String, Any?>(
                    "type" to "EQUALS",
                    "value" to "="
                )
                tokens.add(token)
                }
            }
            currentChar == "<" -> {
                val token = mutableMapOf<String, Any?>(
                    "type" to "LESS",
                    "value" to "<"
                )
                tokens.add(token)
            }
            currentChar == ">" -> {
                val token = mutableMapOf<String, Any?>(
                    "type" to "MORE",
                    "value" to ">"
                )
                tokens.add(token)
            }
            currentChar == "+" -> {
                val token = mutableMapOf<String, Any?>(
                    "type" to "PLUS",
                    "value" to "+"
                )
                tokens.add(token)
            }
            currentChar == "-" -> {
                val token = mutableMapOf<String, Any?>(
                    "type" to "MINUS",
                    "value" to "-"
                )
                tokens.add(token)
            }
            currentChar == "*" -> {
                val token = mutableMapOf<String, Any?>(
                    "type" to "MULTIPLY",
                    "value" to "*"
                )
                tokens.add(token)
            }
            currentChar == "/" -> {
                val token = mutableMapOf<String, Any?>(
                    "type" to "DIVIDE",
                    "value" to "/"
                )
                tokens.add(token)
            }
            currentChar == ";" -> {
                val token = mutableMapOf<String, Any?>( 
                    "type" to "SEMICOLON",
                    "value" to ";"
                )
                tokens.add(token)
            }
            currentChar == "," -> {
                val token = mutableMapOf<String, Any?>(
                    "type" to "COMMA",
                    "value" to ","
                )
                tokens.add(token)
            }
            currentChar == "." -> {
                val token = mutableMapOf<String, Any?>(
                    "type" to "DOT",
                    "value" to "."
                )
                tokens.add(token)
            }
            currentChar == "{" -> {
                val token = mutableMapOf<String, Any?>(
                    "type" to "LBRACE",
                    "value" to "{"
                )
                tokens.add(token)
            }
            currentChar == "}" -> {
                val token = mutableMapOf<String, Any?>(         
                    "type" to "RBRACE",
                    "value" to "}"
                )
                tokens.add(token)
            }  
            currentChar == ":" -> {
                val token = mutableMapOf<String, Any?>(
                    "type" to "COLON",
                    "value" to ":"
                )
                tokens.add(token)
            }
            currentChar == "!" -> {
                val token = mutableMapOf<String, Any?>(
                    "type" to "EXCLAMATION",
                    "value" to "!"
                )
                tokens.add(token)
            }
            currentChar == "?" -> {
                val token = mutableMapOf<String, Any?>(
                    "type" to "QUESTION",
                    "value" to "?"
                )
                tokens.add(token)
            }
            currentChar == "&" -> {
                val token = mutableMapOf<String, Any?>(
                    "type" to "AMPERSAND",
                    "value" to "&"
                )
                tokens.add(token)
            }
            currentChar == "|" -> {
                val token = mutableMapOf<String, Any?>(
                    "type" to "PIPE",
                    "value" to "|"
                )
                tokens.add(token)
            }
            currentChar == "%" -> {
                val token = mutableMapOf<String, Any?>(
                    "type" to "PERCENT",
                    "value" to "%"
                )
                tokens.add(token)
            }
            else -> {
                val token = mutableMapOf<String, Any?>(
                    "type" to "UNKNOWN",
                    "value" to currentChar
                )
                tokens.add(token)
            }
        }
        current++
    }
    return tokens
}