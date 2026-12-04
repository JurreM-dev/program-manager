import kotlin.js.JsAny
import kotlin.js.JsExport

import help.call

import lexer.tokenize
import parser.parse
import compiler.compile

typealias itemArray = MutableList<MutableMap<String, Any?>>
typealias item = MutableMap<String, Any?>

@JsExport
fun star(output: JsAny, source: String): String {
    val contents = tokenize(output, source)
    val ast = parse(contents, output)
    if(ast.isNullOrEmpty()) {
        call(output, "ERROR, error in parser")
        return ""
    }
    val particleCode = compile(ast, output)
    if(particleCode.isNullOrEmpty()) {
        call(output, "ERROR, error in compiler")
        return ""
    }
    val particleString = particleCode.joinToString("\n")
    return particleString
}