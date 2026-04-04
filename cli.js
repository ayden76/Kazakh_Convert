/**
 * 哈萨克文字转换工具 - CLI版本 2.0
 * 支持阿拉伯文和西里尔文之间的转换
 * 支持用户词典管理
 * 与1.0版本兼容
 */

const fs = require('fs');
const path = require('path');

// 字符映射表
const charMaps = {
    // 阿拉伯文字符映射表
    arabicCharMap: {
        // 小写字母映射
        'q': 'چ', 'w': 'ۋ', 'e': 'ء', 'r': 'ر', 't': 'ت', 'y': 'ي', 'u': 'ۇ', 'i': 'ڭ', 'o': 'و', 'p': 'پ',
        '[': ']', ']': '[', 'a': 'ھ', 's': 'س', 'd': 'د', 'f': 'ا', 'g': 'ە', 'h': 'ى', 'j': 'ق',
        'k': 'ك', 'l': 'ل', ';': '؛', "'": "'", 'z': 'ز', 'x': 'ش', 'c': 'ع', 'v': 'ۆ', 'b': 'ب', 'n': 'ن',
        'm': 'م', ',': '،',
        // 大写字母映射
        'Q': 'چ', 'W': 'ۋ', 'E': 'ء', 'R': 'ر', 'T': 'ت', 'Y': 'ي', 'U': 'ٷ', 'I': 'ڭ', 'O': 'ٶ', 'P': 'پ',
        '{': '}', '}': '{', 'A': 'ٵ', 'S': 'س', 'D': 'د', 'F': 'ف', 'G': 'گ', 'H': 'ح', 'J': 'ج',
        'K': 'ك', 'L': 'ل', ':': ':', '"': '"', 'Z': 'ز', 'X': 'ع', 'C': 'ۆ', 'V': 'ب', 'B': 'ن', 'N': 'م',
        'M': 'م', '<': '»', '>': '«', '?': '؟'
    },

    // 西里尔文字符映射表
    cyrillicCharMap: {
        // 小写字母映射
        'q': 'й', 'w': 'ц', 'e': 'у', 'r': 'к', 't': 'е', 'y': 'н', 'u': 'г', 'i': 'ш', 'o': 'щ', 'p': 'з',
        '[': 'х', ']': 'ъ', 'a': 'ф', 's': 'ы', 'd': 'в', 'f': 'а', 'g': 'п', 'h': 'р', 'j': 'о',
        'k': 'л', 'l': 'д', ';': 'ж', "'": 'э', 'z': 'я', 'x': 'ч', 'c': 'с', 'v': 'м', 'b': 'и', 'n': 'т',
        'm': 'ь', ',': 'б', '.': 'ю', '/': 'ё',
        // 大写字母映射
        'Q': 'Й', 'W': 'Ц', 'E': 'У', 'R': 'К', 'T': 'Е', 'Y': 'Н', 'U': 'Г', 'I': 'Ш', 'O': 'Щ', 'P': 'З',
        '{': 'Х', '}': 'Ъ', 'A': 'Ф', 'S': 'Ы', 'D': 'В', 'F': 'А', 'G': 'П', 'H': 'Р', 'J': 'О',
        'K': 'Л', 'L': 'Д', ':': 'Ж', '"': 'Э', 'Z': 'Я', 'X': 'Ч', 'C': 'С', 'V': 'М', 'B': 'И', 'N': 'Т',
        'M': 'Ь', '<': 'Б', '>': 'ю',
        // 特殊字符映射
        '2': 'ә', '@': 'Ә', '3': 'і', '#': 'І', '4': 'ң', '$': 'Ң', '5': 'ғ', '%': 'Ғ',
        '6': ',', '^': ':', '7': '.', '&': ';', '8': 'ү', '*': 'Ү', '9': 'ұ', '(': 'Ұ',
        '0': 'қ', ')': 'Қ', '-': 'ө', '_': 'Ө', '=': 'һ', '+': 'Һ'
    },

    // 西里尔文到阿拉伯文的映射表
    cyrillicToArabicMap: {
        // 符合字映射表
        'ю': 'يۋ', 'ё': 'يو', 'щ': 'شش', 'ц': 'تس', 'я': 'يا', 'ә': 'ءا', 'і': 'ءى', 'ү': 'ءۇ', 'ө': 'ءو',
        // 基本字符映射
        'й': 'ي', 'у': 'ۋ', 'к': 'ك', 'е': 'ە', 'н': 'ن', 'г': 'گ', 'ш': 'ش', 'з': 'ز',
        'х': 'ح', 'ф': 'ف', 'ы': 'ى', 'в': 'ۆ', 'а': 'ا', 'п': 'پ', 'р': 'ر', 'о': 'و',
        'л': 'ل', 'д': 'د', 'ж': 'ج', 'э': 'ە', 'ч': 'چ', 'с': 'س', 'м': 'م', 'и': 'ي', 'т': 'ت',
        'ь': '', 'б': 'ب', 'ң': 'ڭ', 'ғ': 'ع', 'ұ': 'ۇ', 'қ': 'ق', 'һ': 'ھ',
        // 特殊字符映射
        ';': '؛', ',': '،', '?': '؟',
    },

    // 阿拉伯文到西里尔文的映射表
    arabicToCyrillicMap: {}
};

// 创建阿拉伯文到西里尔文的反向映射表
for (let cyrillic in charMaps.cyrillicToArabicMap) {
    if (charMaps.cyrillicToArabicMap[cyrillic] !== '') {
        charMaps.arabicToCyrillicMap[charMaps.cyrillicToArabicMap[cyrillic]] = cyrillic;
    }
}

// 用户词库
let userDict = {
    cyrillic: {},
    arabic: {}
};

// 词库文件路径
const dictFilePath = path.join(__dirname, 'user.dic');

/**
 * 加载用户词库
 */
function loadUserDict() {
    try {
        if (fs.existsSync(dictFilePath)) {
            const content = fs.readFileSync(dictFilePath, 'utf8');
            const lines = content.split('\n');
            let currentSection = null;

            for (let line of lines) {
                line = line.trim();
                if (line.startsWith('[') && line.endsWith(']')) {
                    currentSection = line.substring(1, line.length - 1);
                } else if (currentSection && line.includes('=')) {
                    const [key, value] = line.split('=').map(item => item.trim());
                    if (key && value) {
                        userDict[currentSection][key] = value;
                    }
                }
            }
        }
    } catch (error) {
        console.error('加载词库时出错:', error.message);
    }
}

/**
 * 保存用户词库
 */
function saveUserDict() {
    try {
        let content = '';

        // 保存阿拉伯文词库
        content += '[arabic]\n';
        for (let [key, value] of Object.entries(userDict.arabic)) {
            content += `${key} = ${value}\n`;
        }
        content += '\n';

        // 保存西里尔文词库
        content += '[cyrillic]\n';
        for (let [key, value] of Object.entries(userDict.cyrillic)) {
            content += `${key} = ${value}\n`;
        }

        fs.writeFileSync(dictFilePath, content, 'utf8');
        return true;
    } catch (error) {
        console.error('保存词库时出错:', error.message);
        return false;
    }
}

/**
 * 应用用户词库修正
 * @param {string} text - 转换后的文本
 * @param {string} mode - 当前模式 ('arabic' 或 'cyrillic')
 * @returns {string} 修正后的文本
 */
function applyUserDict(text, mode) {
    if (!text || typeof text !== 'string') {
        return text;
    }
    
    // 根据模式选择对应的词库
    // arabic模式（阿拉伯文转西里尔文）：使用cyrillic词库修正西里尔文
    // cyrillic模式（西里尔文转阿拉伯文）：使用arabic词库修正阿拉伯文
    const dict = mode === 'cyrillic' ? userDict.arabic : userDict.cyrillic;
    
    // 按照长度排序，优先替换较长的词语
    const words = Object.keys(dict).sort((a, b) => b.length - a.length);
    
    let result = text;
    
    for (let word of words) {
        const replacement = dict[word];
        
        // 使用正则表达式进行全局替换
        const escapedWord = word.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
        const regex = new RegExp(escapedWord, 'g');
        result = result.replace(regex, replacement);
    }
    
    return result;
}

/**
 * 西里尔文转阿拉伯文
 * @param {string} text - 西里尔文文本
 * @returns {string} 阿拉伯文文本
 */
function convertCyrillicToArabic(text) {
    try {
        if (typeof text !== 'string') {
            throw new Error('输入必须是字符串');
        }

        text = text.toLowerCase();
        let result = '';
        let i = 0;

        while (i < text.length) {
            let foundMatch = false;
            let char = text[i];
            
            if (charMaps.cyrillicToArabicMap.hasOwnProperty(char)) {
                result += charMaps.cyrillicToArabicMap[char];
                foundMatch = true;
            }

            if (!foundMatch) {
                result += char;
            }

            i++;
        }

        return result;
    } catch (error) {
        console.error('西里尔文转阿拉伯文时出错:', error.message);
        return text;
    }
}

/**
 * 阿拉伯文转西里尔文
 * @param {string} text - 阿拉伯文文本
 * @returns {string} 西里尔文文本
 */
function convertArabicToCyrillic(text) {
    try {
        if (typeof text !== 'string') {
            throw new Error('输入必须是字符串');
        }

        let result = text;
        const arabicChars = Object.keys(charMaps.arabicToCyrillicMap).sort((a, b) => b.length - a.length);

        for (let arabicChar of arabicChars) {
            const escapedChar = arabicChar.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
            try {
                const regex = new RegExp(escapedChar, 'g');
                result = result.replace(regex, charMaps.arabicToCyrillicMap[arabicChar]);
            } catch (regexError) {
                console.warn('正则表达式错误，跳过字符:', arabicChar, regexError);
                continue;
            }
        }

        return result;
    } catch (error) {
        console.error('阿拉伯文转西里尔时出错:', error.message);
        return text;
    }
}

/**
 * 西里尔文语法处理
 * @param {string} text - 西里尔文文本
 * @returns {string} 处理后的文本
 */
function cyrillicGrammar(text) {
    try {
        if (typeof text !== 'string') {
            throw new Error('输入必须是字符串');
        }

        const lines = text.split('\n');

        const processedLines = lines.map(line => {
            const words = line.split(/\s+/);

            const processedWords = words.map(word => {
                if (word.includes('к') || word.includes('г') || word.includes('э') || word.includes('ء')) {
                    word = word
                        .split('')
                        .map(char => {
                            switch (char) {
                                case 'а': return 'ә';
                                case 'о': return 'ө';
                                case 'ұ': return 'ү';
                                case 'ы': return 'і';
                                default: return char;
                            }
                        })
                        .join('');
                }

                word = word.replace(/ء/g, '');
                word = word.replace(/Ь/g, '');
                return word;
            });

            return processedWords.join(' ');
        });

        return processedLines.join('\n');
    } catch (error) {
        console.error('西里尔文语法处理时出错:', error.message);
        return text;
    }
}

/**
 * 阿拉伯文语法处理
 * @param {string} text - 阿拉伯文文本
 * @returns {string} 处理后的文本
 */
function arabicGrammar(text) {
    try {
        if (typeof text !== 'string') {
            throw new Error('输入必须是字符串');
        }

        const lines = text.split('\n');

        const processedLines = lines.map(line => {
            const words = line.split(/\s+/);

            const processedWords = words.map(word => {
                if (word.includes('ء')) {
                    if (word.includes('ك') || word.includes('گ') || word.includes('ە')) {
                        word = word.replace(/ء/g, '');
                    } else {
                        if (word.length > 2) {
                            word = 'ء' + word.replace(/ء/g, '');
                            const firstTwo = word.slice(0, 2);
                            const rest = word.slice(2).replace(/ء/g, '');
                            word = firstTwo + rest;
                        }
                    }
                }

                return word;
            });

            return processedWords.join(' ');
        });

        return processedLines.join('\n');
    } catch (error) {
        console.error('阿拉伯文语法处理时出错:', error.message);
        return text;
    }
}

/**
 * 根据模式转换文本
 * @param {string} text - 输入文本
 * @param {string} mode - 模式 ('arabic' 或 'cyrillic')
 * @returns {string} 转换后的文本
 */
function convertText(text, mode) {
    if (mode === 'cyrillic') {
        let result = convertCyrillicToArabic(text);
        result = arabicGrammar(result);
        // 应用用户词库修正
        result = applyUserDict(result, mode);
        return result;
    } else {
        let result = convertArabicToCyrillic(text);
        result = cyrillicGrammar(result);
        // 应用用户词库修正
        result = applyUserDict(result, mode);
        return result;
    }
}

/**
 * 添加词语到词库
 * @param {string} type - 词库类型 ('cyrillic' 或 'arabic')
 * @param {string} key - 键
 * @param {string} value - 值
 * @returns {boolean} 是否成功
 */
function addWord(type, key, value) {
    if (!['cyrillic', 'arabic'].includes(type)) {
        console.error('无效的词库类型');
        return false;
    }

    if (!key || !value) {
        console.error('键和值不能为空');
        return false;
    }

    userDict[type][key] = value;
    return saveUserDict();
}

/**
 * 删除词库中的词语
 * @param {string} type - 词库类型 ('cyrillic' 或 'arabic')
 * @param {string} key - 键
 * @returns {boolean} 是否成功
 */
function removeWord(type, key) {
    if (!['cyrillic', 'arabic'].includes(type)) {
        console.error('无效的词库类型');
        return false;
    }

    if (!key) {
        console.error('键不能为空');
        return false;
    }

    if (userDict[type][key]) {
        delete userDict[type][key];
        return saveUserDict();
    } else {
        console.error('词语不存在');
        return false;
    }
}

/**
 * 更新词库中的词语
 * @param {string} type - 词库类型 ('cyrillic' 或 'arabic')
 * @param {string} key - 键
 * @param {string} value - 新值
 * @returns {boolean} 是否成功
 */
function updateWord(type, key, value) {
    if (!['cyrillic', 'arabic'].includes(type)) {
        console.error('无效的词库类型');
        return false;
    }

    if (!key || !value) {
        console.error('键和值不能为空');
        return false;
    }

    if (userDict[type][key]) {
        userDict[type][key] = value;
        return saveUserDict();
    } else {
        console.error('词语不存在');
        return false;
    }
}

/**
 * 显示词库内容
 */
function showDict() {
    console.log('=== 用户词库 ===');
    
    console.log('\n[阿拉伯文词库]');
    if (Object.keys(userDict.arabic).length === 0) {
        console.log('  空');
    } else {
        for (let [key, value] of Object.entries(userDict.arabic)) {
            console.log(`  ${key} = ${value}`);
        }
    }
    
    console.log('\n[西里尔文词库]');
    if (Object.keys(userDict.cyrillic).length === 0) {
        console.log('  空');
    } else {
        for (let [key, value] of Object.entries(userDict.cyrillic)) {
            console.log(`  ${key} = ${value}`);
        }
    }
}

// 命令行参数解析
function parseArgs() {
    const args = process.argv.slice(2);
    const options = {
        mode: 'arabic', // 默认模式：阿拉伯文
        text: '',
        action: 'convert', // 默认动作：转换
        dictType: '',
        dictKey: '',
        dictValue: ''
    };

    // 检查是否为1.0版本的参数格式
    if (args.length >= 2 && (args[0] === 'A' || args[0] === 'C')) {
        // 1.0版本格式：node cli.js A "сәлем" 或 node cli.js C "قالايسىز؟"
        options.mode = args[0] === 'A' ? 'cyrillic' : 'arabic';
        options.text = args.slice(1).join(' ');
        options.action = 'convert';
        return options;
    }

    // 2.0版本的长参数格式
    let i = 0;
    while (i < args.length) {
        const arg = args[i];
        
        switch (arg) {
            case '-m':
            case '--mode':
                if (i + 1 < args.length) {
                    options.mode = args[i + 1];
                    i += 2;
                } else {
                    console.error('缺少模式参数');
                    process.exit(1);
                }
                break;
            case '-t':
            case '--text':
                if (i + 1 < args.length) {
                    options.text = args[i + 1];
                    i += 2;
                } else {
                    console.error('缺少文本参数');
                    process.exit(1);
                }
                break;
            case '-a':
            case '--action':
                if (i + 1 < args.length) {
                    options.action = args[i + 1];
                    i += 2;
                } else {
                    console.error('缺少动作参数');
                    process.exit(1);
                }
                break;
            case '-d':
            case '--dict-type':
                if (i + 1 < args.length) {
                    options.dictType = args[i + 1];
                    i += 2;
                } else {
                    console.error('缺少词库类型参数');
                    process.exit(1);
                }
                break;
            case '-k':
            case '--dict-key':
                if (i + 1 < args.length) {
                    options.dictKey = args[i + 1];
                    i += 2;
                } else {
                    console.error('缺少词库键参数');
                    process.exit(1);
                }
                break;
            case '-v':
            case '--dict-value':
                if (i + 1 < args.length) {
                    options.dictValue = args[i + 1];
                    i += 2;
                } else {
                    console.error('缺少词库值参数');
                    process.exit(1);
                }
                break;
            case '-h':
            case '--help':
                showHelp();
                process.exit(0);
                break;
            default:
                console.error(`未知参数: ${arg}`);
                showHelp();
                process.exit(1);
        }
    }

    return options;
}

// 显示帮助信息
function showHelp() {
    console.log('哈萨克文字转换工具 - CLI版本 2.0');
    console.log('支持阿拉伯文和西里尔文之间的双向转换');
    console.log('');
    console.log('=== 1.0版本兼容模式 ===');
    console.log('用法: node cli.js [A|C] "文本"');
    console.log('');
    console.log('参数:');
    console.log('  A    转换为阿拉伯文');
    console.log('  C    转换为西里尔文');
    console.log('  文本 要转换的哈萨克语文本（用引号包裹）');
    console.log('');
    console.log('1.0版本示例:');
    console.log('  西里尔文转阿拉伯文: node cli.js A "сәлем"');
    console.log('  阿拉伯文转西里尔文: node cli.js C "قالايسىز؟"');
    console.log('');
    console.log('=== 2.0版本扩展模式 ===');
    console.log('用法: node cli.js [选项]');
    console.log('');
    console.log('选项:');
    console.log('  -m, --mode <mode>          转换模式: arabic (阿拉伯文→西里尔文) 或 cyrillic (西里尔文→阿拉伯文)');
    console.log('  -t, --text <text>          要转换的文本');
    console.log('  -a, --action <action>      动作: convert (转换), add (添加词语), remove (删除词语), update (更新词语), show (显示词库)');
    console.log('  -d, --dict-type <type>     词库类型: cyrillic (西里尔文) 或 arabic (阿拉伯文)');
    console.log('  -k, --dict-key <key>       词库键');
    console.log('  -v, --dict-value <value>   词库值');
    console.log('  -h, --help                 显示帮助信息');
    console.log('');
    console.log('2.0版本示例:');
    console.log('  转换文本: node cli.js --mode arabic --text "مرحبا"');
    console.log('  添加词语: node cli.js --action add --dict-type cyrillic --dict-key "көмсөмөл" --dict-value "комсомол"');
    console.log('  删除词语: node cli.js --action remove --dict-type arabic --dict-key "پايىز"');
    console.log('  更新词语: node cli.js --action update --dict-type cyrillic --dict-key "көмсөмөл" --dict-value "комсомол"');
    console.log('  显示词库: node cli.js --action show');
}

// 主函数
function main() {
    // 加载用户词库
    loadUserDict();

    // 解析命令行参数
    const options = parseArgs();

    switch (options.action) {
        case 'convert':
            if (!options.text) {
                console.error('转换动作需要提供文本参数');
                showHelp();
                process.exit(1);
            }
            const result = convertText(options.text, options.mode);
            console.log('转换结果:');
            console.log(result);
            break;
        case 'add':
            if (!options.dictType || !options.dictKey || !options.dictValue) {
                console.error('添加词语动作需要提供词库类型、键和值');
                showHelp();
                process.exit(1);
            }
            if (addWord(options.dictType, options.dictKey, options.dictValue)) {
                console.log('词语添加成功');
            } else {
                console.log('词语添加失败');
            }
            break;
        case 'remove':
            if (!options.dictType || !options.dictKey) {
                console.error('删除词语动作需要提供词库类型和键');
                showHelp();
                process.exit(1);
            }
            if (removeWord(options.dictType, options.dictKey)) {
                console.log('词语删除成功');
            } else {
                console.log('词语删除失败');
            }
            break;
        case 'update':
            if (!options.dictType || !options.dictKey || !options.dictValue) {
                console.error('更新词语动作需要提供词库类型、键和值');
                showHelp();
                process.exit(1);
            }
            if (updateWord(options.dictType, options.dictKey, options.dictValue)) {
                console.log('词语更新成功');
            } else {
                console.log('词语更新失败');
            }
            break;
        case 'show':
            showDict();
            break;
        default:
            console.error(`未知动作: ${options.action}`);
            showHelp();
            process.exit(1);
    }
}

// 执行主函数
main();
