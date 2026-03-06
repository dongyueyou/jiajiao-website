'use client'

import { useState } from "react"
import Link from "next/link"
import { GraduationCap, Plus, LogOut, Menu, X } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"

export default function ParentPage() {
  const [isLoggedIn, setIsLoggedIn] = useState(false)
  const [showMenu, setShowMenu] = useState(false)

  // 模拟的老师数据
  const teachers = [
    {
      id: 1,
      name: "张同学",
      education: "北京大学本科",
      major: "数学专业",
      subjects: "数学",
      experience: "3年家教经验，辅导过5名小学生，成绩平均提升30分",
      rating: 4.8
    },
    {
      id: 2,
      name: "李老师",
      education: "清华大学硕士",
      major: "英语专业",
      subjects: "英语",
      experience: "5年教学经验，曾任新东方英语教师，擅长口语和听力",
      rating: 4.9
    },
    {
      id: 3,
      name: "王同学",
      education: "北京师范大学本科",
      major: "物理学专业",
      subjects: "物理、化学",
      experience: "2年家教经验，擅长用生动例子讲解复杂概念",
      rating: 4.7
    }
  ]

  // 模拟的我的招聘
  const myJobs = [
    {
      id: 1,
      subject: "数学",
      grade: "小学五年级",
      status: "招聘中",
      applicants: 5
    }
  ]

  return (
    <div className="min-h-screen">
      {/* 导航栏 */}
      <nav className="border-b bg-white/50 backdrop-blur-sm sticky top-0 z-50">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <Link href="/" className="flex items-center space-x-2">
              <GraduationCap className="h-8 w-8 text-green-600" />
              <span className="text-2xl font-bold text-gray-800">家教平台</span>
            </Link>

            {/* 桌面菜单 */}
            <div className="hidden md:flex items-center space-x-4">
              <Link href="/parent/post">
                <Button>
                  <Plus className="h-4 w-4 mr-2" />
                  发布招聘
                </Button>
              </Link>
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
              <Link href="/parent/post">
                <Button className="w-full">
                  <Plus className="h-4 w-4 mr-2" />
                  发布招聘
                </Button>
              </Link>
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
                <CardTitle className="text-center">家长登录</CardTitle>
                <CardDescription className="text-center">
                  登录后可以发布招聘信息和查看老师简历
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <label className="text-sm font-medium">手机号</label>
                  <input
                    type="tel"
                    className="w-full mt-1 px-3 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-green-500"
                    placeholder="请输入手机号"
                  />
                </div>
                <div>
                  <label className="text-sm font-medium">密码</label>
                  <input
                    type="password"
                    className="w-full mt-1 px-3 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-green-500"
                    placeholder="请输入密码"
                  />
                </div>
                <div className="text-sm text-gray-600">
                  还没有账号？ <Link href="/register" className="text-green-600 hover:underline">立即注册</Link>
                </div>
                <Button
                  onClick={() => setIsLoggedIn(true)}
                  className="w-full bg-green-600 hover:bg-green-700"
                >
                  登录
                </Button>
              </CardContent>
            </Card>
          </div>
        ) : (
          // 已登录状态
          <div>
            {/* 我的招聘 */}
            <div className="mb-8">
              <div className="flex justify-between items-center mb-4">
                <h2 className="text-2xl font-bold">我的招聘</h2>
                <Link href="/parent/post">
                  <Button>
                    <Plus className="h-4 w-4 mr-2" />
                    发布新招聘
                  </Button>
                </Link>
              </div>
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
                {myJobs.map((job) => (
                  <Card key={job.id} className="border-green-200">
                    <CardHeader>
                      <CardTitle className="text-lg">{job.subject}</CardTitle>
                      <CardDescription>{job.grade}</CardDescription>
                    </CardHeader>
                    <CardContent>
                      <div className="flex justify-between text-sm">
                        <span className="text-green-600 font-medium">招聘中</span>
                        <span className="text-gray-600">
                          {job.applicants}人申请
                        </span>
                      </div>
                      <Button className="w-full mt-4">查看申请</Button>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </div>

            {/* 浏览老师 */}
            <div>
              <h2 className="text-2xl font-bold mb-4">推荐老师</h2>
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                {teachers.map((teacher) => (
                  <Card key={teacher.id} className="hover:shadow-lg transition-shadow">
                    <CardHeader>
                      <div className="flex items-start justify-between">
                        <div>
                          <CardTitle>{teacher.name}</CardTitle>
                          <CardDescription>{teacher.education}</CardDescription>
                        </div>
                        <div className="flex items-center bg-yellow-100 px-2 py-1 rounded">
                          <span className="text-yellow-600 font-bold">★</span>
                          <span className="ml-1 text-sm font-medium">{teacher.rating}</span>
                        </div>
                      </div>
                    </CardHeader>
                    <CardContent>
                      <div className="space-y-2 text-sm">
                        <div>
                          <span className="font-medium">专业：</span>
                          {teacher.major}
                        </div>
                        <div>
                          <span className="font-medium">可教科目：</span>
                          {teacher.subjects}
                        </div>
                        <div className="text-gray-600 pt-2">
                          {teacher.experience}
                        </div>
                      </div>
                      <div className="flex gap-2 mt-4">
                        <Button className="flex-1">联系老师</Button>
                        <Button variant="outline" className="flex-1">查看详情</Button>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
