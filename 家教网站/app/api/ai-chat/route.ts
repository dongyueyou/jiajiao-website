import { NextRequest, NextResponse } from 'next/server'

// DeepSeek API 配置
const DEEPSEEK_API_KEY = process.env.DEEPSEEK_API_KEY || 'your-deepseek-api-key'
const DEEPSEEK_API_URL = 'https://api.deepseek.com/v1/chat/completions'

export async function POST(request: NextRequest) {
  try {
    const { message } = await request.json()

    if (!message) {
      return NextResponse.json(
        { error: '请输入消息' },
        { status: 400 }
      )
    }

    // 构建系统提示词
    const systemPrompt = `你是一个专业的家教咨询助手，主要帮助学生/老师解答以下问题：
1. 如何与家长有效沟通
2. 家教时应该注意哪些事项
3. 如何制定教学计划
4. 遇到学生不听话怎么办
5. 如何展示自己的优势
6. 家教的常见问题解答

请用简洁、实用的中文回答，避免使用过于专业的术语。如果问题超出家教范围，请礼貌地说明。`

    // 调用 DeepSeek API
    const response = await fetch(DEEPSEEK_API_URL, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${DEEPSEEK_API_KEY}`
      },
      body: JSON.stringify({
        model: 'deepseek-chat',
        messages: [
          { role: 'system', content: systemPrompt },
          { role: 'user', content: message }
        ],
        temperature: 0.7,
        max_tokens: 1000
      })
    })

    if (!response.ok) {
      const error = await response.text()
      console.error('DeepSeek API error:', error)
      return NextResponse.json(
        { error: 'AI服务暂时不可用，请稍后再试' },
        { status: 500 }
      )
    }

    const data = await response.json()
    const aiResponse = data.choices[0]?.message?.content || '抱歉，我没有理解您的问题，请再试一次。'

    return NextResponse.json({ response: aiResponse })

  } catch (error) {
    console.error('AI Chat error:', error)
    return NextResponse.json(
      { error: '服务器错误，请稍后再试' },
      { status: 500 }
    )
  }
}
