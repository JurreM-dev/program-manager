package compiler

import kotlin.js.JsAny
import kotlin.js.JsExport

import help.call

typealias itemArray = MutableList<MutableMap<String, Any?>>
typealias item = MutableMap<String, Any?>

private class CompileState {
    val compiledParticle = mutableListOf<String>()
    var pointerCounter = 0
    val jumpCounter = 0
    val variablePointers = mutableListOf<MutableMap<String, Any>>()
}

private class CompileFailure : RuntimeException()

fun compile(AST: itemArray, output: JsAny): MutableList<String>? {
    val state = CompileState()
    val result = compile(AST, output, state) ?: return null
    state.compiledParticle.add("HLT")
    return result
}

private fun compile(AST: itemArray, output: JsAny, state: CompileState): MutableList<String>? {

    /* 
        different registers and what to use them for:
        A - pointers while loading/storing
        B - temporary storage for loading/storing
        C - temporary storage for math operations and if statements
        D - temporary storage for if statements
        H - no reference string outputs
    */

    val compiledParticle = state.compiledParticle
    val variablePointers = state.variablePointers
    return try {
    for(node: item in AST) {
        when(node.get("type")) {
            "print" -> {
                val type = node.get("specifier")
                if(type == "noRefString") {
                    var prevCode: Int = -1
                    for(ch in node.get("value") as String) {
                        val code = ch.code
                        if(code != prevCode) {
                            prevCode = code
                            val setStr = "SET H $code"
                            compiledParticle.add(setStr)
                        }
                        compiledParticle.add("OUTC H")
                    }
                } else if(type == "reference") {
                    val varName = node.get("value")
                    val keyExists = variablePointers.any { it["name"] == varName }
                    var varType: String
                    if(!keyExists) {
                        call(output, "cannot reveal a variable that does not exist")
                        throw CompileFailure()
                    }
                    val pointerData = variablePointers.find { it["name"] == varName }
                    if (pointerData == null) {
                        call(output, "cannot reveal a variable that does not exist")
                        throw CompileFailure()
                    }
                    val pointerType = pointerData["type"]
                    if(pointerType == "integer") {
                        val pointer = pointerData["memoryPointer"]
                        val setStr = "SET A $pointer"
                        compiledParticle.add(setStr)
                        val getStr = "LOAD B A"
                        val outStr = "OUT B"
                        compiledParticle.add(getStr)
                        compiledParticle.add(outStr)
                    } else if(pointerType == "character") {
                        val specific = pointerData["specifics"]
                        println(specific)
                        if(specific == "charArrayHead") {
                            println("head found")
                            val startPointer = pointerData["memoryPointer"]
                            val memorySize = pointerData["arrayLength"] as Int
                            var setStr = "SET A $startPointer"
                            compiledParticle.add(setStr)
                            var getStr = "LOADB B A"
                            var outStr = "OUTC B"
                            compiledParticle.add(getStr)
                            compiledParticle.add(outStr)
                            var l: Int = 1
                            while(l < memorySize) {
                                val keyExistsSec = variablePointers.any { it["name"] == "$varName$l" }
                                if(!keyExistsSec) {
                                    call(output, "cannot reveal a variable that does not exist")
                                    throw CompileFailure()
                                }
                                val pointerDataSec = variablePointers.find { it["name"] == "$varName$l" }
                                if (pointerDataSec == null) {
                                    call(output, "cannot reveal a variable that does not exist")
                                    throw CompileFailure()
                                }
                                val pointer = pointerDataSec["memoryPointer"]
                                setStr = "SET A $pointer"
                                getStr = "LOADB B A"
                                outStr = "OUTC B"
                                compiledParticle.add(setStr)
                                compiledParticle.add(getStr)
                                compiledParticle.add(outStr)
                                l++
                            }
                        } else {
                            val pointer = pointerData["memoryPointer"]
                            val setStr = "SET A $pointer"
                            compiledParticle.add(setStr)
                            val getStr = "LOADB B A"
                            val outStr = "OUTC B"
                            compiledParticle.add(getStr)
                            compiledParticle.add(outStr)
                        }
                    }
                } else if(type == "noRefInt") {
                    val printedValue = node.get("value")
                    val setStr = "SET H $printedValue"
                    compiledParticle.add(setStr)
                    val printStr = "OUT H"
                    compiledParticle.add(printStr)
                } else {
                    call(output, "unknown reveal type ignored")
                }
            }
            "intDecleration" -> {
                val name = node.get("name") as String
                val value = node.get("value") as Int

                val keyExists = variablePointers.any { it["name"] == name }

                if(keyExists) {
                    call(output, "cannot declare a variable that already exists")
                    throw CompileFailure()
                }

                val createStr = "SET B $value"
                compiledParticle.add(createStr)
                val pointer = state.pointerCounter
                val pointStr = "SET A $pointer"
                compiledParticle.add(pointStr)
                val storeStr = "STORE B A"
                compiledParticle.add(storeStr)

                val pointerData = mutableMapOf<String, Any>(
                    "name" to name,
                    "memoryPointer" to state.pointerCounter,
                    "size" to 2,
                    "type" to "integer"
                )
                state.pointerCounter += 2
                variablePointers.add(pointerData)
            }
            "charDecleration" -> {
                val name = node.get("name") as String
                val value = node.get("value") as String

                val keyExists = variablePointers.any { it["name"] == name }

                if(keyExists) {
                    call(output, "cannot declare a variable that already exists")
                    throw CompileFailure()
                }
                val asciiVal = value.first().code
                
                val createStr = "SET B $asciiVal"
                compiledParticle.add(createStr)
                val pointer = state.pointerCounter
                val pointerStr = "SET A $pointer"
                compiledParticle.add(pointerStr)
                val storeStr = "STOREB B A"
                compiledParticle.add(storeStr)

                val pointerData = mutableMapOf<String, Any>(
                    "name" to name,
                    "memoryPointer" to state.pointerCounter,
                    "size" to 1,
                    "type" to "character"
                )
                state.pointerCounter += 1
                variablePointers.add(pointerData)
            }
            "charArrayDecleration" -> {
                val name = node.get("name") as String
                val foundVal = node.get("value") as String
                val keyExists = variablePointers.any { it["name"] == name }
                if(keyExists) {
                    call(output, "cannot declare a variable that already exists")
                    throw CompileFailure()
                }
                var l = 0
                for(ch in foundVal) {
                    val valueUsed = ch.code
                    var nameUsed = "$name$l"
                    if(l == 0) {
                        nameUsed = "$name"
                    }
                    var specifics = "charArrayMember"
                    if(l == 0) {
                        specifics = "charArrayHead"
                    }
                    val createStr = "SET B $valueUsed"
                    compiledParticle.add(createStr)
                    val pointer = state.pointerCounter
                    val pointerStr = "SET A $pointer"
                    compiledParticle.add(pointerStr)
                    val storeStr = "STOREB B A"
                    compiledParticle.add(storeStr)
                    val pointerData = mutableMapOf<String, Any>(
                        "name" to nameUsed,
                        "type" to "character",
                        "memoryPointer" to pointer,
                        "size" to 1,
                        "specifics" to specifics
                    )
                    if(l == 0) {
                        pointerData["arrayLength"] = foundVal.length
                    }
                    state.pointerCounter++
                    variablePointers.add(pointerData)
                    l++
                }
            }
            "programExit" -> {
                compiledParticle.add("HLT")
            }
            "incrementVariable" -> {
                val varName = node.get("varName") as String
                val keyExists = variablePointers.any { it["name"] == varName }
                if(!keyExists) {
                    call(output, "cannot increment a variable that does not exist: $varName")
                    throw CompileFailure()
                }
                val pointerData = variablePointers.find { it["name"] == varName }
                if (pointerData == null) {
                    call(output, "cannot increment a variable that does not exist: $varName")
                    throw CompileFailure()
                }
                val pointerType = pointerData["type"]
                if(pointerType != "integer") {
                    call(output, "cannot increment a variable that is not an integer: $varName")
                    throw CompileFailure()
                }
                val pointer = pointerData["memoryPointer"]
                compiledParticle.add("SET C 1")
                val ptrStr = "SET A $pointer"
                val loadStr = "LOAD B A" 
                compiledParticle.add(ptrStr)
                compiledParticle.add(loadStr)
                val addStr = "ADD B C"
                val setStr = "STORE B A"
                compiledParticle.add(addStr)
                compiledParticle.add(setStr)
            }
            "intVariableChange" -> {
                val varName = node.get("varName") as String
                val keyExists = variablePointers.any { it["name"] == varName }
                if(!keyExists) {
                    call(output, "cannot change a variable that does not exist: $varName")
                    throw CompileFailure()
                }
                val pointerData = variablePointers.find { it["name"] == varName }
                if (pointerData == null) {
                    call(output, "cannot change a variable that does not exist: $varName")
                    throw CompileFailure()
                }
                val pointerType = pointerData["type"]
                if(pointerType != "integer") {
                    call(output, "cannot change a variable that is not an integer or character: $varName")
                    throw CompileFailure()
                }

                val newValue = node.get("value") as? Int ?: throw CompileFailure()

                val pointer = pointerData["memoryPointer"]
                val ptrStr = "SET A $pointer"
                val setStr = "SET B $newValue"
                val storeStr = "STORE B A"
                compiledParticle.add(ptrStr)
                compiledParticle.add(setStr)
                compiledParticle.add(storeStr)
            }
            "charVariableChange" -> {
                val varName = node.get("varName") as String
                val keyExists = variablePointers.any { it["name"] == varName }
                if(!keyExists) {
                    call(output, "cannot change a variable that does not exist: $varName")
                    throw CompileFailure()
                }
                val pointerData = variablePointers.find { it["name"] == varName }
                if (pointerData == null) {
                    call(output, "cannot change a variable that does not exist: $varName")
                    throw CompileFailure()
                }
                val pointerType = pointerData["type"]
                if(pointerType != "character") {
                    call(output, "cannot change a variable that is not an integer or character: $varName")
                    throw CompileFailure()
                }

                val newValueStr = node.get("value") as? String ?: throw CompileFailure()
                val asciiVal = newValueStr.first().code

                val pointer = pointerData["memoryPointer"]

                val ptrStr = "SET A $pointer"
                val setStr = "SET B $asciiVal"
                val storeStr = "STOREB B A"
                compiledParticle.add(ptrStr)
                compiledParticle.add(setStr)
                compiledParticle.add(storeStr)
            }
            "ifStatement" -> {
                fun checkPtr(side: String): Any? {
                    var sideVal = "leftValue"
                    if(side == "left") {
                        sideVal = "leftValue"
                    } else if(side == "right") {
                        sideVal = "rightValue"
                    }
                    val varName = node.get(sideVal) as? String ?: throw CompileFailure()
                    val keyExists = variablePointers.any { it["name"] == varName }
                    if(!keyExists) {
                        call(output, "cannot change a variable that does not exist: $varName")
                        throw CompileFailure()
                    }
                    val pointerData = variablePointers.find { it["name"] == varName }
                    if (pointerData == null) {
                        call(output, "cannot change a variable that does not exist: $varName")
                        throw CompileFailure()
                    }
                    val pointer = pointerData["memoryPointer"]
                    return pointer
                }
                println(node)
                val leftType = node.get("leftType") 
                if(leftType != "variable") {
                    call(output, "if statements can only process variables, not $leftType")
                    throw CompileFailure()
                }
                val rightType = node.get("rightType")
                if(rightType != "variable") {
                    call(output, "if statements can only process variables, not $rightType")
                    throw CompileFailure()  
                }

                val leftPointer = checkPtr("left")
                val rightPointer = checkPtr("right")

                val leftPtrStr = "SET A $leftPointer"
                val leftLoadStr = "LOAD B A"
                val rightPtrStr = "SET A $rightPointer"
                val rightLoadStr = "LOAD C A"
                compiledParticle.add(leftPtrStr)
                compiledParticle.add(leftLoadStr)
                compiledParticle.add(rightPtrStr)
                compiledParticle.add(rightLoadStr)

                val cmpStr = "CMP B C"
                compiledParticle.add(cmpStr)

                val comparator = node.get("comparator") as? String ?: throw CompileFailure()

                val adress = state.jumpCounter

                if(comparator == "EQUALS") {
                    val jmpStr = "JNE ifJmp$adress"
                    compiledParticle.add(jmpStr)
                } else {
                    call(output, "COMPILER ERROR, unknown comparison in if statement")
                    throw CompileFailure()
                }
                val body = node["body"] as? itemArray ?: throw CompileFailure()
                if (compile(body, output, state) == null) {
                    throw CompileFailure()
                }
                compiledParticle.add("ifJmp${adress}:")
            }
            else -> {
                val type = node.get("type")
                call(output, "unknown ast node: $type")
            }
        }
    }
    compiledParticle
    } catch (_: CompileFailure) {
        null
    }
}