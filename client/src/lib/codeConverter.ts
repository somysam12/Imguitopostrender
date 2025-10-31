export interface ConversionResult {
  code: string;
  errors: string[];
  warnings: string[];
}

export function convertImGuiToPostRender(imguiCode: string): ConversionResult {
  const errors: string[] = [];
  const warnings: string[] = [];
  let convertedCode = imguiCode;

  try {
    convertedCode = convertedCode
      .replace(/draw->AddLine\(/g, 'DrawList->AddLine(')
      .replace(/draw->AddRect\(/g, 'DrawList->AddRect(')
      .replace(/draw->AddCircle\(/g, 'DrawList->AddCircle(')
      .replace(/draw->AddText\(/g, 'DrawList->AddText(')
      .replace(/draw->AddRectFilled\(/g, 'DrawList->AddRectFilled(')
      .replace(/draw->AddCircleFilled\(/g, 'DrawList->AddCircleFilled(')
      .replace(/ImGui::GetBackgroundDrawList\(\)/g, 'ImGui::GetForegroundDrawList()')
      .replace(/ImGui::GetWindowDrawList\(\)/g, 'ImGui::GetForegroundDrawList()');

    convertedCode = convertedCode.replace(
      /ImVec2\s+(\w+),\s*(\w+);/g,
      'ImVec2 $1{}, $2{};'
    );

    if (convertedCode.includes('W2S(')) {
      convertedCode = convertedCode.replace(
        /if\s*\(W2S\((.*?)\)\s*&&\s*W2S\((.*?)\)\)\s*{/g,
        'if (W2S($1) && W2S($2)) {'
      );
    }

    if (!convertedCode.includes('ImGui::GetForegroundDrawList()') && 
        !convertedCode.includes('DrawList')) {
      warnings.push('Consider using ImGui::GetForegroundDrawList() for post-render compatibility');
    }

    if (convertedCode.includes('draw->')) {
      errors.push('Found "draw->" that should be replaced with "DrawList->"');
    }

    convertedCode = '// Post-Render Compatible Code\n' + convertedCode;

  } catch (error) {
    errors.push(`Conversion error: ${error instanceof Error ? error.message : 'Unknown error'}`);
  }

  return {
    code: convertedCode,
    errors,
    warnings
  };
}
