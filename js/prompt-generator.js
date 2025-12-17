// 提示词生成器模块
class PromptGenerator {
    constructor(vocabularyManager) {
        this.vocabularyManager = vocabularyManager;
    }

    // 生成完整的提示词
    generatePrompt(theme, title) {
        // 获取主题词汇
        const vocabulary = this.vocabularyManager.generateDetailedVocabulary(theme);

        if (!vocabulary) {
            throw new Error(`未找到主题"${theme}"的词汇数据`);
        }

        // 构建更简洁的提示词，避免使用Markdown格式
        const prompt = `儿童识字小报《${title}》，主题是${theme}，适合5-9岁儿童学习。

画面要求：
- 竖版A4尺寸，卡通插画风格
- 顶部大标题：《${title}》，白色粗体字，彩色描边
- 明亮温暖的色彩，清晰简洁的构图
- 包含1个可爱的卡通人物正在${theme}场景中活动

必须包含的物品（每个物品都要有拼音和汉字标签）：
${vocabulary.core}

${vocabulary.items}

${vocabulary.environment}

重要要求：所有文字标签必须是白色字体！
标签格式：每个物品旁边贴上彩色背景的小标签（可以是红色、蓝色、黄色、绿色等），标签上的文字必须是白色粗体，上面一行拼音，下面一行汉字。白色文字在彩色背景上要清晰可见，形成强烈对比。

风格：儿童绘本风格，高饱和度色彩，线条清晰，8K分辨率。重点确保所有文字都是白色！`;

        // 检查提示词长度
        if (prompt.length > 9000) {
            throw new Error('生成的提示词过长，请简化内容');
        }

        return prompt;
    }

    // 生成简化版提示词（用于调试或快速预览）
    generateSimplePrompt(theme, title) {
        return `儿童识字小报：《${title}》
主题：${theme}
适合年龄：5-9岁
格式：竖版A4，学习小报版式
要求：包含15-20个带拼音标注的汉字，儿童绘本风格`;
    }

    // 验证输入参数
    validateInputs(theme, title) {
        const errors = [];

        if (!theme || theme.trim() === '') {
            errors.push('主题不能为空');
        }

        if (!title || title.trim() === '') {
            errors.push('标题不能为空');
        }

        if (title.length > 50) {
            errors.push('标题长度不能超过50个字符');
        }

        // 检查主题是否在词汇库中
        if (theme && this.vocabularyManager.vocabularyData && !this.vocabularyManager.vocabularyData[theme]) {
            errors.push(`未找到主题"${theme}"的词汇库`);
        }

        return errors;
    }

    // 获取提示词预览
    getPromptPreview(theme, title) {
        try {
            const prompt = this.generatePrompt(theme, title);
            return {
                success: true,
                preview: prompt.substring(0, 200) + '...',
                length: prompt.length
            };
        } catch (error) {
            return {
                success: false,
                error: error.message
            };
        }
    }
}