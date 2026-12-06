package parser

import kotlin.js.JsAny
import kotlin.js.JsExport

import help.call

typealias itemArray = MutableList<MutableMap<String, Any?>>
typealias item = MutableMap<String, Any?>

private class ParseFailure : RuntimeException()

fun parse(tokens: itemArray, output: JsAny): itemArray? {
    var i = 0
    var running = true
    val AST = mutableListOf<MutableMap<String, Any?>>()

    fun eat(expectedType: String): item {
        val token = tokens.getOrNull(i) ?: throw ParseFailure()
        if(token?.get("type") != expectedType) throw ParseFailure()
        i++
        return token
    }
    return try {
        while(i < tokens.size && running) {
        var curToken = tokens[i]
        var curVal = curToken["value"]
        var curType = curToken["type"]
        when {
            // print statement
            curType == "IDENTIFIER" && curVal == "reveal" -> {
                eat("IDENTIFIER")
                eat("LPAREN")
                val nextToken = tokens[i]
                val nextType = nextToken.get("type")
                when(nextType) {
                    "STRING" -> {
                        val printToken = eat("STRING")
                        eat("RPAREN")
                        val printString = printToken.get("value")
                        val node = mutableMapOf<String, Any?>(
                            "type" to "print",
                            "specifier" to "noRefString",
                            "value" to printString
                        )
                        AST.add(node)
                    }
                    "IDENTIFIER" -> {
                        val variableToken = eat("IDENTIFIER")
                        val nextToken = tokens[i]
                        val nextType = nextToken.get("type")
                        var printName = variableToken.get("value")
                        if(nextType == "LBRACKET") {
                            eat("LBRACKET")
                            val arrIndexObj = eat("INTEGER")
                            val arrIndex = arrIndexObj.get("value") as? Int ?: throw ParseFailure()
                            eat("RBRACKET")
                            if(arrIndex < 0) {
                                call(output, "cannot have negative array indexes")
                                throw ParseFailure()
                            }
                            if(arrIndex > 0) {
                                printName = "$printName$arrIndex"
                            } 
                        }
                        
                        eat("RPAREN")
                        val node = mutableMapOf<String, Any?>(
                            "type" to "print",
                            "specifier" to "reference",
                            "value" to printName
                        )
                        AST.add(node)
                    }
                    "INTEGER" -> {
                        val printToken = eat("INTEGER")
                        eat("RPAREN")
                        val printNum = printToken.get("value") as? Int ?: throw ParseFailure()
                        if(printNum < 0 || printNum > 0xFFFF) {
                            throw ParseFailure()
                        }
                        val node = mutableMapOf<String, Any?>(
                            "type" to "print",
                            "specifier" to "noRefInt",
                            "value" to printNum
                        )
                        AST.add(node)
                    }
                }}
            
            // integer declaration
            curType == "IDENTIFIER" && curVal == "int" -> {
                eat("IDENTIFIER")
                val nameToken = eat("IDENTIFIER")
                eat("EQUALS")
                val valueToken = eat("INTEGER")
                val integer = valueToken["value"] as? Int ?: throw ParseFailure()
                if(integer < 0 || integer > 0xFFFF) {
                    throw ParseFailure()
                }
                val name = nameToken.get("value")
                val node = mutableMapOf<String, Any?>(
                    "type" to "intDecleration",
                    "name" to name,
                    "value" to integer
                )
                AST.add(node)}
            // char declaration
            curType == "IDENTIFIER" && curVal == "char" -> {
                eat("IDENTIFIER")
                val nameToken = eat("IDENTIFIER")
                eat("EQUALS")
                val valueToken = eat("STRING")
                val valueUsed = valueToken.get("value") as? String ?: throw ParseFailure()
                if(valueUsed.length > 1 || valueUsed.length < 1) {
                    call(output, "unvalid char: too many characters")
                    throw ParseFailure()
                }
                val name = nameToken.get("value")
                val node = mutableMapOf<String, Any?>(
                    "type" to "charDecleration",
                    "name" to name,
                    "value" to valueUsed
                )
                AST.add(node)}       
            // list declaration
            curType == "IDENTIFIER" && curVal == "list" -> {
                eat("IDENTIFIER")
                eat("LESS")
                val typeToken = eat("IDENTIFIER")
                eat("MORE")
                val nameToken = eat("IDENTIFIER")
                eat ("EQUALS")
                val typing = typeToken.get("value")
                val name = nameToken.get("value") as? String ?: throw ParseFailure()
                when(typing) {
                    "char" -> {
                        val valueToken = eat("STRING")
                        val value = valueToken.get("value") as? String ?: throw ParseFailure()
                        val node = mutableMapOf<String, Any?>(
                            "type" to "charArrayDecleration",
                            "name" to name,
                            "value" to value
                        )
                        AST.add(node)
                    }
                }}
            
            // if statements
            curType == "IDENTIFIER" && curVal == "if" -> {
                eat("IDENTIFIER")
                eat("LPAREN")
                var next = tokens[i]
                var right: String
                var left: String
                var rightVal: Any?
                var leftVal: Any?
                if(next["type"] == "IDENTIFIER") {
                    left = "variable"
                    val used = eat("IDENTIFIER")
                    leftVal = used["value"]
                } else {
                    throw ParseFailure()
                }
                val comparator = tokens[i]
                var compOp: String
                if(comparator["type"] == "EQUALCHECK") {
                    eat("EQUALCHECK")
                    compOp = "EQUALS"
                } else {
                    call(output, "ERROR: Invalid comparator ${comparator["value"]}")
                    throw ParseFailure()
                }
                next = tokens[i]
                if(next["type"] == "IDENTIFIER") {
                    right = "variable"
                    val used = eat("IDENTIFIER")
                    rightVal = used["value"]
                } else {
                    throw ParseFailure()
                }
                eat("RPAREN")
                eat("LBRACE")
                var nestCount = 1
                val body = mutableListOf<MutableMap<String, Any?>>()
                while(i < tokens.size && nestCount > 0) {
                    val tok = tokens[i]
                    val type = tok["type"]
                    if(type == "LBRACE") {
                        nestCount++
                    }
                    if(type == "RBRACE") {
                        nestCount--
                        if(nestCount == 0) {
                            break
                        }
                    }
                    body.add(tok)
                    if(i >= tokens.size) {
                       throw ParseFailure()
                    }
                    i++
                }
                eat("RBRACE")

                val parsedBody = parse(body, output) ?: throw ParseFailure()
                val node = mutableMapOf<String, Any?>(
                    "type" to "ifStatement",
                    "leftType" to left,
                    "rightType" to right,
                    "leftValue" to leftVal,
                    "rightValue" to rightVal,
                    "comparator" to compOp,
                    "body" to parsedBody
                )
                println(node)
                AST.add(node)
            }

            // exit statement
            curType == "IDENTIFIER" && curVal == "exit" -> {
                eat("IDENTIFIER")
                val node = mutableMapOf<String, Any?>(
                    "type" to "programExit"
                )
                AST.add(node)
            }

            // variable operations
            curType == "IDENTIFIER" -> {
                val nameToken = eat("IDENTIFIER")
                val nextToken = tokens[i]
                val overToken = tokens[i + 1]
                if(nextToken.get("type") == "PLUS" && overToken.get("type") == "PLUS") {
                    val node = mutableMapOf<String, Any?>(
                        "type" to "incrementVariable",
                        "varName" to nameToken.get("value")
                    )
                    println(node)
                    AST.add(node)
                    continue;
                }
                if(nextToken.get("type") == "EQUALS") {
                    eat("EQUALS")
                    if(overToken.get("type") == "INTEGER") {
                        val valueToken = eat("INTEGER") 
                        val valueFound = valueToken.get("value") as? Int ?: {
                            call(output, "ERROR: Expected integer value")
                            throw ParseFailure()
                        }
                        val node = mutableMapOf<String, Any?>(
                            "type" to "intVariableChange",
                            "varName" to nameToken.get("value"),
                            "value" to valueFound
                        )
                        println(node)
                        AST.add(node)
                        continue
                    } else if(overToken.get("type") == "STRING") {
                        val valueToken = eat("STRING") 
                        val valueUsed = valueToken["value"] as? String ?: run {
                            call(output, "ERROR: Expected string or character value")
                            throw ParseFailure()
                        }
                        val len = valueUsed.length
                        if(len > 0 && len < 2) {
                            val node = mutableMapOf<String, Any?>(
                                "type" to "charVariableChange",
                                "varName" to nameToken.get("value"),
                                "value" to valueUsed
                            )
                            println(node)
                            AST.add(node)
                            continue
                        }
                    }
                }
            }
            else -> {
                i++
            }}
        }
        AST
    } catch (_: ParseFailure) {
        call(output, "ERROR, invalid syntax ${tokens.getOrNull(i)?.get("value")}")
        null
    }
    
}