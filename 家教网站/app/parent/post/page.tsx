'use client'

import { useState } from "react"
import Link from "next/link"
import { ArrowLeft, Save, GraduationCap } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"

export default function ParentPostPage() {
  const [formData, setFormData] = useState({
    subject: "",
    grade: "",
    time: "",
    location: "",
    salary: "",
    requirements: "",
    studentInfo: ""
  })

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    })
  }

  const handleSubmit = () => {
    // 这里应该调用API提交数据
    alert("招聘发布成功！")
  }

  return (
    <div className="min-h-screen">
      {/* 导航栏 */}
      <nav className="border-b bg-white/50 backdrop-blur-sm">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <Link href="/" className="flex items-center space-x-2">
              <GraduationCap className="h-8 w-8 text-green-600" />
              <span className="text-2xl font-bold text-gray-800">家教平台</span>
            </Link>
            <Link href="/parent">
              <Button variant="outline">返回首页</Button>
            </Link>
          </div>
        </div>
      </nav>

      {/* 主要内容 */}
      <div className="container mx-auto px-4 py-8">
        <Link href="/parent" className="inline-flex items-center text-green-600 hover:underline mb-6">
          <ArrowLeft className="h-4 w-4 mr-2" />
          返回
        </Link>

        <h1 className="text-3xl font-bold mb-6">发布招聘信息</h1>

        <div className="max-w-3xl mx-auto">
          <Card>
            <CardHeader>
              <CardTitle>填写招聘需求</CardTitle>
              <CardDescription>
                请详细填写您的需求，这样能更快找到合适的老师
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              {/* 科目信息 */}
              <div className="space-y-4">
                <h3 className="font-semibold text-lg">科目信息</h3>

                <div className="grid md:grid-cols-2 gap-4">
                  <div>
                    <label className="text-sm font-medium">科目 *</label>
                    <select
                      name="subject"
                      value={formData.subject}
                      onChange={handleChange}
                      className="w-full mt-1 px-3 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-green-500"
                    >
                      <option value="">请选择科目</option>
                      <option value="语文">语文</option>
                      <option value="数学">数学</option>
                      <option value="英语">英语</option>
                      <option value="物理">物理</option>
                      <option value="化学">化学</option>
                      <option value="生物">生物</option>
                      <option value="历史">历史</option>
                      <option value="地理">地理</option>
                      <option value="政治">政治</option>
                      <option value="其他">其他</option>
                    </select>
                  </div>

                  <div>
                    <label className="text-sm font-medium">年级 *</label>
                    <select
                      name="grade"
                      value={formData.grade}
                      onChange={handleChange}
                      className="w-full mt-1 px-3 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-green-500"
                    >
                      <option value="">请选择年级</option>
                      <option value="小学一年级">小学一年级</option>
                      <option value="小学二年级">小学二年级</option>
                      <option value="小学三年级">小学三年级</option>
                      <option value="小学四年级">小学四年级</option>
                      <option value="小学五年级">小学五年级</option>
                      <option value="小学六年级">小学六年级</option>
                      <option value="初中一年级">初中一年级</option>
                      <option value="初中二年级">初中二年级</option>
                      <option value="初中三年级">初中三年级</option>
                      <option value="高中一年级">高中一年级</option>
                      <option value="高中二年级">高中二年级</option>
                      <option value="高中三年级">高中三年级</option>
                    </select>
                  </div>
                </div>
              </div>

              {/* 时间地点 */}
              <div className="space-y-4">
                <h3 className="font-semibold text-lg">时间地点</h3>

                <div>
                  <label className="text-sm font-medium">上课时间 *</label>
                  <Input
                    name="time"
                    value={formData.time}
                    onChange={handleChange}
                    placeholder="例如：每周六上午9:00-11:00，每周一三五晚上"
                  />
                </div>

                <div>
                  <label className="text-sm font-medium">上课地点 *</label>
                  <Input
                    name="location"
                    value={formData.location}
                    onChange={handleChange}
                    placeholder="例如：朝阳区某小区，或可上门"
                  />
                </div>

                <div>
                  <label className="text-sm font-medium">期望薪资 *</label>
                  <Input
                    name="salary"
                    value={formData.salary}
                    onChange={handleChange}
                    placeholder="例如：100元/小时，可面议"
                  />
                </div>
              </div>

              {/* 学生信息 */}
              <div className="space-y-4">
                <h3 className="font-semibold text-lg">学生信息</h3>

                <div>
                  <label className="text-sm font-medium">学生情况 *</label>
                  <Textarea
                    name="studentInfo"
                    value={formData.studentInfo}
                    onChange={handleChange}
                    placeholder="请描述学生的基本情况，例如：成绩中等，数学较弱，需要加强基础..."
                    rows={3}
                  />
                </div>
              </div>

              {/* 老师要求 */}
              <div className="space-y-4">
                <h3 className="font-semibold text-lg">对老师的要求</h3>

                <div>
                  <label className="text-sm font-medium">具体要求 *</label>
                  <Textarea
                    name="requirements"
                    value={formData.requirements}
                    onChange={handleChange}
                    placeholder="请描述对老师的要求，例如：需要有教学经验、重点大学优先、性格开朗等..."
                    rows={4}
                  />
                </div>
              </div>

              {/* 提交按钮 */}
              <div className="pt-4">
                <Button
                  onClick={handleSubmit}
                  className="w-full bg-green-600 hover:bg-green-700"
                  size="lg"
                >
                  <Save className="h-4 w-4 mr-2" />
                  发布招聘
                </Button>
              </div>
            </CardContent>
          </Card>

          {/* 提示信息 */}
          <Card className="mt-6 border-blue-200 bg-blue-50">
            <CardHeader>
              <CardTitle className="text-lg">💡 小提示</CardTitle>
            </CardHeader>
            <CardContent className="text-sm text-gray-700 space-y-2">
              <p>• 详细描述学生情况，能帮老师更好地了解需求</p>
              <p>• 合理的薪资要求能吸引更多优质老师</p>
              <p>• 发布后会展示给所有符合要求的老师</p>
              <p>• 收到老师申请后，您可以选择合适的进行联系</p>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}
