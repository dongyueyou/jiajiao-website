'use client'

import { useState } from "react"
import Link from "next/link"
import { GraduationCap, MessageCircle, FileText, LogOut, Menu, X } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"

export default function StudentPage() {
  const [isLoggedIn, setIsLoggedIn] = useState(false)
  const [showMenu, setShowMenu] = useState(false)
  const [showAIChat, setShowAIChat] = useState(false)

  // 模拟的招聘数据
  const jobs = [
    {
      id: 1,
      subject: "数学",
      grade: "小学五年级",
      time: "每周六上午9:00-11:00",
      salary: "100元/小时",
      location: "朝阳区",
      requirements: "需要有小学数学教学经验，有耐心"
    },
    {
      id: 2,
      subject: "英语",
      grade: "初中二年级",
      time: "每周一、三、五晚上7:00-8:30",
      salary: "150元/小时",
      location: "海淀区",
      requirements: "英语专业优先，口语流利"
    },
    {
      id: 3,
      subject: "物理",
      grade: "高中一年级",
      time: "每周日下午2:00-4:00",
      salary: "200元/小时",
      location: "西城区",
      requirements: "有高中物理教学经验，重点大学优先"
    }
  ]

  return (
    <div className="min-h-screen">
      {/* 导航栏 */}
      <nav className="border-b bg-white/50 backdrop-blur-sm sticky top-0 z-50">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <Link href="/" className="flex items-center space-x-2">
              <GraduationCap className="h-8 w-8 text-blue-600" />
              <span className="text-2xl font-bold text-gray-800">家教平台</span>
            </Link>

            {/* 桌面菜单 */}
            <div className="hidden md:flex items-center space-x-4">
              <Link href="/student/profile">
                <Button variant="ghost">我的简历</Button>
              </Link>
              <Button
                onClick={() => setShowAIChat(true)}
                className="bg-purple-600 hover:bg-purple-700"
              >
                <MessageCircle className="h-4 w-4 mr-2" />
                AI助手
              </Button>
              {isLoggedIn && (
                <Button variant="ghost" onClick={() => setIsLoggedIn(false)}>
                  <LogOut className="h-4 w-4 mr-2" />
                  退出
                </Button>
              )}
            </div>

            {/* 移动端菜单按钮 */}
            <button
              className="md:hidden"
              onClick={() => setShowMenu(!showMenu)}
            >
              {showMenu ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>

          {/* 移动端菜单 */}
          {showMenu && (
            <div className="md:hidden mt-4 space-y-2">
              <Link href="/student/profile">
                <Button variant="ghost" className="w-full">我的简历</Button>
              </Link>
              <Button
                onClick={() => setShowAIChat(true)}
                className="w-full bg-purple-600 hover:bg-purple-700"
              >
                <MessageCircle className="h-4 w-4 mr-2" />
                AI助手
              </Button>
              {isLoggedIn && (
                <Button variant="ghost" className="w-full" onClick={() => setIsLoggedIn(false)}>
                  <LogOut className="h-4 w-4 mr-2" />
                  退出
                </Button>
              )}
            </div>
          )}
        </div>
      </nav>

      {/* 主要内容 */}
      <div className="container mx-auto px-4 py-8">
        {!isLoggedIn ? (
          // 未登录状态
          <div className="max-w-md mx-auto">
            <Card>
              <CardHeader>
                <CardTitle className="text-center">学生/老师登录</CardTitle>
                <CardDescription className="text-center">
                  登录后可以查看招聘信息和填写简历
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <label className="text-sm font-medium">手机号</label>
                  <input
                    type="tel"
                    className="w-full mt-1 px-3 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                    placeholder="请输入手机号"
                  />
                </div>
                <div>
                  <label className="text-sm font-medium">密码</label>
                  <input
                    type="password"
                    className="w-full mt-1 px-3 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                    placeholder="请输入密码"
                  />
                </div>
                <div className="text-sm text-gray-600">
                  还没有账号？ <Link href="/register" className="text-blue-600 hover:underline">立即注册</Link>
                </div>
                <Button
                  onClick={() => setIsLoggedIn(true)}
                  className="w-full"
                >
                  登录
                </Button>
              </CardContent>
            </Card>
          </div>
        ) : (
          // 已登录状态 - 显示招聘信息
          <div>
            <h1 className="text-3xl font-bold mb-6">招聘信息</h1>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {jobs.map((job) => (
                <Card key={job.id} className="hover:shadow-lg transition-shadow">
                  <CardHeader>
                    <div className="flex justify-between items-start">
                      <CardTitle>{job.subject}</CardTitle>
                      <span className="text-xs bg-blue-100 text-blue-800 px-2 py-1 rounded">
                        {job.grade}
                      </span>
                    </div>
                    <CardDescription>{job.salary}</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-2 text-sm">
                      <div>
                        <span className="font-medium">时间：</span>
                        {job.time}
                      </div>
                      <div>
                        <span className="font-medium">地点：</span>
                        {job.location}
                      </div>
                      <div className="pt-2">
                        <span className="font-medium">要求：</span>
                        <p className="text-gray-600">{job.requirements}</p>
                      </div>
                    </div>
                    <Button className="w-full mt-4">申请职位</Button>
                  </CardContent>
                </Card>
              ))}
            </div>

            <div className="mt-8 text-center">
              <p className="text-gray-600 mb-4">想完善你的简历，获得更多机会？</p>
              <Link href="/student/profile">
                <Button size="lg">
                  <FileText className="h-4 w-4 mr-2" />
                  填写/修改简历
                </Button>
              </Link>
            </div>
          </div>
        )}
      </div>

      {/* AI聊天窗口 */}
      {showAIChat && (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
          <Card className="w-full max-w-2xl h-[600px] flex flex-col">
            <CardHeader className="border-b pb-4">
              <div className="flex justify-between items-center">
                <div className="flex items-center gap-2">
                  <MessageCircle className="h-5 w-5 text-purple-600" />
                  <CardTitle>AI家教助手</CardTitle>
                </div>
                <Button
                  variant="ghost"
                  size="icon"
                  onClick={() => setShowAIChat(false)}
                >
                  <X className="h-4 w-4" />
                </Button>
              </div>
              <CardDescription>
                我可以帮你解答家教沟通技巧、教学注意事项等问题
              </CardDescription>
            </CardHeader>
            <CardContent className="flex-1 overflow-y-auto p-4 space-y-4">
              <div className="bg-purple-50 p-4 rounded-lg">
                <p className="text-sm text-gray-700">
                  你好！我是AI家教助手。我可以帮你解答：
                </p>
                <ul className="text-sm text-gray-600 mt-2 space-y-1">
                  <li>• 如何与家长有效沟通</li>
                  <li>• 家教时应该注意哪些事项</li>
                  <li>• 如何制定教学计划</li>
                  <li>• 遇到学生不听话怎么办</li>
                </ul>
              </div>
              <div className="flex justify-end">
                <div className="bg-blue-500 text-white p-3 rounded-lg max-w-[80%]">
                  <p className="text-sm">如何跟家长沟通比较好？</p>
                </div>
              </div>
              <div className="flex justify-start">
                <div className="bg-white border p-3 rounded-lg max-w-[80%]">
                  <p className="text-sm text-gray-700">
                    与家长沟通的几个要点：
                    1. 第一次见面时穿着得体，给人专业的感觉
                    2. 提前准备教学计划，展示专业性
                    3. 定期向家长汇报学生进步情况
                    4. 遇到问题时，要建设性地提出解决方案
                    5. 保持耐心，理解家长的焦虑情绪
                  </p>
                </div>
              </div>
            </CardContent>
            <div className="border-t p-4">
              <div className="flex gap-2">
                <input
                  type="text"
                  className="flex-1 px-3 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-purple-500"
                  placeholder="输入你的问题..."
                />
                <Button>发送</Button>
              </div>
            </div>
          </Card>
        </div>
      )}
    </div>
  )
}
