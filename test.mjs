import ts from "typescript";

function extractFunctionDeclaration(filePath) {

    const program = ts.createProgram([filePath], {});
    const checker = program.getTypeChecker();
    const sourceFile = program.getSourceFile(filePath);

    const result = {};

    if (!sourceFile) {
        throw new Error(`Cannot read source file: ${filePath}`);
    }

    ts.forEachChild(sourceFile, (node) => {
        if (ts.isFunctionDeclaration(node) || ts.isVariableDeclaration(node)) {
            let name;
            let parameters;

            if (ts.isFunctionDeclaration(node) && node.name) {
                name = node.name.getText();
                parameters = node.parameters;
            } else if (ts.isVariableDeclaration(node) && node.initializer && ts.isFunctionExpression(node.initializer)) {
                name = node.name.getText();
                parameters = node.initializer.parameters;
            }

            if (name && parameters) {
                result[name] = parameters.map(param => {
                    const parameterName = param.name.getText();
                    const type = checker.getTypeAtLocation(param.type);
                    return {
                        name: parameterName,
                        type: checker.typeToString(type)
                    };
                });
            }
        }
    });

    return result;
}

const result=extractFunctionDeclaration('./types/target/src/default/index.d.ts');

console.log(result);