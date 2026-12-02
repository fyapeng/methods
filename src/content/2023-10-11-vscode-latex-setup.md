---
title: "在 VS Code 中配置 LaTeX 学术写作环境"
date: "2023-10-11"
target: "methods"
themes: []
source_url: "https://mp.weixin.qq.com/s/j7dLliLlvB9YfkTkTYC3dg"
summary: "记录在 VS Code 中配置高效 LaTeX 学术写作、双向定位与参考文献补全环境的实用方案。"
---

# VS Code中LaTeX的环境配置

![](/article-assets/wx-09d84c99ee24.jpg)

最近突然想学LaTeX，但还是纠结选哪种编译器，虽说“差生文具多”，但有一个看起来专业的工具，还是能给自己一些学习的正反馈。就像学Python，有人用jupyter notebook，有人用Pycharm，都能解决问题，但总感觉jupyter还是过于接地气了。

最近突然想到一个比较专业的工具是——Visual Studio Code，看了一下，确实挺不错的。![](/article-assets/wx-c68f1e750347.png)

由于自己也是鼓捣了半天，感觉这个环境配置过程还是有一些麻烦的，所以还是想记录留存一下，万一以后换电脑用上呢，哈哈哈。这个过程主要还是参考主要还是CSDN和知乎上相关攻略。

## 软件准备

其中，VS Code和TeX Live可以通过镜像下载，不然还是太慢了。

SumatraPDF是一个pdf阅读器，其实不安装也可以，只是为了在VS中预览latex文件更方便一些。

1.  Visual Studio Code
    

> 下载地址(Win-64bit)：https://vscode.cdn.azure.cn/stable/c722ca6c7eed3d7987c0d5c3df5c45f6b15e77d1/VSCodeUserSetup-x64-1.65.2.exe

2.  SumatraPDF
    

> 下载地址：https://www.sumatrapdfreader.org/download-free-pdf-viewer

3.  TeX Live
    

> 下载地址：https://mirrors.tuna.tsinghua.edu.cn/CTAN/systems/texlive/Images/

## 核心步骤

这块VS Code安装之后，需要先安装LaTeX的扩展包，可以点击左侧工具栏的扩展（或者利用快捷键`ctrl`+`shift`+`X`直接打开扩展商店），搜索`latex workshop`安装即可![](/article-assets/wx-ca27cfc2d2f2.png)另外，可能也注意到了，在扩展中搜索`Chinese`安装中文语言包，软件界面语言就变成中文了。

* * *

之后，可以利用快捷键`ctrl`+`,`打开设置界面,再点击`扩展`，找到`JSON`，点击`在settings.json中编辑`![](/article-assets/wx-d49816a5d5fb.png)

直接清空，插入下面的代码就可以，注意代码中注释的`注意修改路径`，要替换为自己的SumatraPDF的安装路径。

`"latex-workshop.latex.tools": [       {           "name": "latexmk",           "command": "latexmk",           "args": [           "-synctex=1",           "-interaction=nonstopmode",           "-file-line-error",           "-pdf",           "%DOCFILE%"           ]       },       {           "name": "latexmkrc",           "command": "latexmkrc",           "args": [           "-synctex=1",           "-interaction=nonstopmode",           "-file-line-error",           "-pdf",           "%DOCFILE%"           ]       },       {           "name": "lualatex",           "command": "lualatex",           "args": [           "-synctex=1",           "-interaction=nonstopmode",           "-file-line-error",           "-pdf",           "%DOCFILE%"           ]       },       {           "name": "xelatex",           "command": "xelatex",           "args": [           "-synctex=1",           "-interaction=nonstopmode",           "-file-line-error",           "-pdf",           "%DOCFILE%"           ]       },       {           "name": "pdflatex",           "command": "pdflatex",           "args": [           "-synctex=1",           "-interaction=nonstopmode",           "-file-line-error",           "%DOCFILE%"           ]       },       {           "name": "bibtex",           "command": "bibtex",           "args": [           "%DOCFILE%"           ]       }   ],   "latex-workshop.latex.recipes": [        {           "name": "latexmk",           "tools": [           "latexmk"           ]       },       {           "name": "latexmk(latexmkrc)",           "tools": [           "latexmkrc"           ]       },       {           "name": "latexmk(luatex)",           "tools": [           "lualatex"           ]       },       {           "name": "xelatex",           "tools": [           "xelatex"           ]       },       {           "name": "bibtex",           "tools": [           "bibtex"           ]       },       {           "name": "pdf->bib->pdf->pdf",           "tools": [           "pdflatex",           "bibtex",           "pdflatex",           "pdflatex"           ]       },       {           "name": "xe->bib->xe->xe",           "tools": [           "xelatex",           "bibtex",           "xelatex",           "xelatex"           ]       },       {           "name": "pdflatex",           "tools": [           "pdflatex"           ]       }          ],      //"D:\soft\Microsoft VS Code\Code.exe" "D:\soft\Microsoft VS Code\resources\app\out\cli.js" -g "%f":"%l"   "latex-workshop.latex.autoClean.run": "onBuilt", //删除中间过程文件   //"latex-workshop.latex.autoBuild.run": "never", //取消自动编译   "latex-workshop.view.pdf.viewer": "external", //将外部PDF设为默认   "latex-workshop.view.pdf.ref.viewer":"external", //外部PDF设置   "latex-workshop.view.pdf.external.viewer.command": "D:/soft/SumatraPDF/SumatraPDF.exe", //注意修改路径   "latex-workshop.view.pdf.external.viewer.args": [   "%PDF%"   ],   "latex-workshop.view.pdf.external.synctex.command":"D:/soft/SumatraPDF/SumatraPDF.exe", //注意修改路径   "latex-workshop.view.pdf.external.synctex.args":[   "-forward-search",   "%TEX%",   "%LINE%",   "%PDF%"   ]   `

到这里，基本就没问题了，可以先测试一下，不过我还没学过LaTeX的语法，只能照葫芦画瓢随便写几个字了,新建一个tex文件`test.tex`

`% ctexart代表支持中文，原本的Latex是不支持中文的   \documentclass{ctexart}   \title{测试一下\LaTeX}   \author{Evan}   \date{\today}   % 正文部分   \begin{document}   % maketitle是将标题显示出来   \maketitle   Hello，World!   \section{第一章}   配置成功!   \subsection{第一节}   哈哈哈哈！       \section{第二章}   运行成功！   \end{document}   `

VS能根据文件的扩展名`tex`自动识别，然后最左侧`扩展商店`的下面就出现一个`TeX`的标志，点击之后，就可以编译和预览了，点击`Build LaTeX project`或者利用快捷键`ctrl`+`Alt`+`B`进行编译，成功的标志是，左侧`STRUCTURE`那里出现章节标题，最底下一栏出现`√`；点击`View LaTeX PDF`，就能在右侧出现PDF预览。![](/article-assets/wx-cd664d3f7d1e.png)

不过也有可能遇见一些问题，比如右下角出现报错提示`Recipe terminated with error`![](/article-assets/wx-541c7b1304be.png)

极大概率是没有将LaTeX添加到系统环境变量中，可以在电脑设置中的“系统信息”中点击“高级系统设置”，点击“环境变量”；或者`win`+`R`,输入`sysdm.cpl`，点击“高级”，再点击“环境变量”![](/article-assets/wx-6ab2c0d50894.png)

主要是编辑系统变量`Path`，在里面新建texlive的路径就行。这是当时百度的结果，不过我当时发现我的系统变量的Path里是有texlive路径的，但还是没法正常编译，然后我在**用户变量**的那个Path里也添加了texlive路径之后，就一切正常了。![](/article-assets/wx-b190c540d87d.png)

  

### 至此，就大功告成了！

![](/article-assets/wx-e03de817be09.gif)
