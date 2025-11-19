let title : string = "intro";
//title = undefined; // OK if strictNullChecks is off
//title = null; // OK if strictNullChecks is off

let subtitle: string | undefined = "Getting Started";
subtitle = undefined; // OK

let description: string | null = "This is a TypeScript file.";
description = null; // OK

// void : function that does not return anything
function logMessage(message: string): void {
    console.log(`Log: ${message}`);
}

logMessage("Hello, TypeScript!");

// never : function that never returns (throws error or infinite loop)
function throwError(errorMsg: string): never {
    throw new Error(errorMsg);
}

// Uncommenting the next line will terminate the program with an error
// throwError("This is a fatal error!");

// DONT USE ANY -> defeats the purpose of TypeScript

// breaks the code not at compile time but at runtime which is very bad