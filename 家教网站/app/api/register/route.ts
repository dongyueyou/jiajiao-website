import { NextRequest, NextResponse } from 'next/server'
import { supabase } from '@/lib/supabase'

export async function POST(request: NextRequest) {
  try {
    const { phone, password, role } = await request.json()

    if (!phone || !password || !role) {
      return NextResponse.json(
        { error: '请填写完整信息' },
        { status: 400 }
      )
    }

    // 验证手机号格式
    const phoneRegex = /^1[3-9]\d{9}$/
    if (!phoneRegex.test(phone)) {
      return NextResponse.json(
        { error: '手机号格式不正确' },
        { status: 400 }
      )
    }

    // 验证密码长度
    if (password.length < 6) {
      return NextResponse.json(
        { error: '密码至少6位' },
        { status: 400 }
      )
    }

    // 检查手机号是否已注册
    const { data: existingUser } = await supabase
      .from('users')
      .select('id')
      .eq('phone', phone)
      .single()

    if (existingUser) {
      return NextResponse.json(
        { error: '该手机号已注册' },
        { status: 400 }
      )
    }

    // 创建用户
    const { data: newUser, error: insertError } = await supabase
      .from('users')
      .insert([
        {
          phone,
          password, // 注意：实际项目中应该对密码进行哈希加密
          role, // 'student' 或 'parent'
          created_at: new Date().toISOString()
        }
      ])
      .select()
      .single()

    if (insertError) {
      console.error('Insert error:', insertError)
      return NextResponse.json(
        { error: '注册失败，请稍后再试' },
        { status: 500 }
      )
    }

    return NextResponse.json({
      message: '注册成功',
      user: {
        id: newUser.id,
        phone: newUser.phone,
        role: newUser.role
      }
    })

  } catch (error) {
    console.error('Register error:', error)
    return NextResponse.json(
      { error: '服务器错误，请稍后再试' },
      { status: 500 }
    )
  }
}
