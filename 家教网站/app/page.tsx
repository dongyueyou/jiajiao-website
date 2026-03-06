'use client'

import Link from "next/link"
import { GraduationCap, Users, MessageCircle, Sparkles } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"

export default function Home() {
  return (
    <div className="min-h-screen">
      {/* 导航栏 */}
      <nav className="border-b bg-white/50 backdrop-blur-sm">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-2">
              <GraduationCap className="h-8 w-8 text-blue-600" />
              <span className="text-2xl font-bold text-gray-800">家教平台</span>
            </div>
            <div className="space-x-4">
              <Link href="/student">
                <Button variant="ghost">学生/老师入口</Button>
              </Link>
              <Link href="/parent">
                <Button>家长入口</Button>
              </Link>
            </div>
          </div>
        </div>
      </nav>

      {/* 首页内容 */}
      <div className="container mx-auto px-4 py-16">
        {/* Hero区域 */}
        <div className="text-center mb-16">
          <h1 className="text-5xl font-bold mb-6 bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent">
            连接优质家教与家庭
          </h1>
          <p className="text-xl text-gray-600 mb-8 max-w-2xl mx-auto">
            专业的家教招聘平台，让每个孩子都能找到适合的老师
          </p>
          <div className="flex justify-center gap-4">
            <Link href="/student">
              <Button size="lg" className="text-lg">
                我是学生/老师
              </Button>
            </Link>
            <Link href="/parent">
              <Button size="lg" variant="outline" className="text-lg">
                我是家长
              </Button>
            </Link>
          </div>
        </div>

        {/* 功能特点 */}
        <div className="grid md:grid-cols-3 gap-8 mb-16">
          <Card className="hover:shadow-lg transition-shadow">
            <CardHeader>
              <GraduationCap className="h-12 w-12 text-blue-600 mb-4" />
              <CardTitle>学生/老师端</CardTitle>
              <CardDescription>
                填写个人简历，展示教学经验，获得家长青睐
              </CardDescription>
            </CardHeader>
            <CardContent>
              <ul className="space-y-2 text-sm text-gray-600">
                <li>✓ 完善的个人资料</li>
                <li>✓ 简历填写功能</li>
                <li>✓ 查看招聘信息</li>
                <li>✓ AI智能助手</li>
              </ul>
            </CardContent>
          </Card>

          <Card className="hover:shadow-lg transition-shadow">
            <CardHeader>
              <Users className="h-12 w-12 text-green-600 mb-4" />
              <CardTitle>家长端</CardTitle>
              <CardDescription>
                发布招聘需求，快速找到合适的家教老师
              </CardDescription>
            </CardHeader>
            <CardContent>
              <ul className="space-y-2 text-sm text-gray-600">
                <li>✓ 发布招聘信息</li>
                <li>✓ 浏览老师简历</li>
                <li>✓ 多种筛选条件</li>
                <li>✓ 简单快捷操作</li>
              </ul>
            </CardContent>
          </Card>

          <Card className="hover:shadow-lg transition-shadow">
            <CardHeader>
              <Sparkles className="h-12 w-12 text-purple-600 mb-4" />
              <CardTitle>AI智能助手</CardTitle>
              <CardDescription>
                专业的家教咨询，解答沟通问题和教学建议
              </CardDescription>
            </CardHeader>
            <CardContent>
              <ul className="space-y-2 text-sm text-gray-600">
                <li>✓ 家教沟通技巧</li>
                <li>✓ 教学注意事项</li>
                <li>✓ 常见问题解答</li>
                <li>✓ 24小时在线</li>
              </ul>
            </CardContent>
          </Card>
        </div>

        {/* 使用说明 */}
        <div className="bg-white rounded-lg p-8 shadow-sm">
          <h2 className="text-2xl font-bold mb-6 text-center">如何使用</h2>
          <div className="grid md:grid-cols-2 gap-8">
            <div>
              <h3 className="text-lg font-semibold mb-3 flex items-center gap-2">
                <GraduationCap className="h-5 w-5 text-blue-600" />
                学生/老师
              </h3>
              <ol className="space-y-2 text-gray-600">
                <li>1. 注册账号，填写基本信息</li>
                <li>2. 完善个人简历和教学经验</li>
                <li>3. 浏览家长发布的招聘信息</li>
                <li>4. 使用AI助手咨询教学问题</li>
              </ol>
            </div>
            <div>
              <h3 className="text-lg font-semibold mb-3 flex items-center gap-2">
                <Users className="h-5 w-5 text-green-600" />
                家长
              </h3>
              <ol className="space-y-2 text-gray-600">
                <li>1. 注册账号，填写家长信息</li>
                <li>2. 发布孩子学习需求</li>
                <li>3. 浏览老师简历和资质</li>
                <li>4. 联系合适的老师</li>
              </ol>
            </div>
          </div>
        </div>
      </div>

      {/* 底部 */}
      <footer className="border-t bg-white/50 backdrop-blur-sm mt-16">
        <div className="container mx-auto px-4 py-8 text-center text-gray-600">
          <p>© 2024 家教平台. 让每个孩子都能找到适合的老师</p>
        </div>
      </footer>
    </div>
  )
}
