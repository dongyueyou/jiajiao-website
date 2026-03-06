'use client'

import { useState } from "react"
import Link from "next/link"
import { ArrowLeft, Save, GraduationCap } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"

export default function StudentProfilePage() {
  const [formData, setFormData] = useState({
    name: "",
    gender: "",
    age: "",
    education: "",
    major: "",
    school: "",
    phone: "",
    email: "",
    subjects: "",
    experience: "",
    selfIntroduction: "",
    teachingStyle: ""
  })

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    })
  }

  const handleSave = () => {
    // 这里应该调用API保存数据
    alert("简历保存成功！")
  }

  return (
    <div className="min-h-screen">
      {/* 导航栏 */}
      <nav className="border-b bg-white/50 backdrop-blur-sm">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <Link href="/" className="flex items-center space-x-2">
              <GraduationCap className="h-8 w-8 text-blue-600" />
              <span className="text-2xl font-bold text-gray-800">家教平台</span>
            </Link>
            <Link href="/student">
              <Button variant="outline">返回首页</Button>
            </Link>
          </div>
        </div>
      </nav>

      {/* 主要内容 */}
      <div className="container mx-auto px-4 py-8">
        <Link href="/student" className="inline-flex items-center text-blue-600 hover:underline mb-6">
          <ArrowLeft className="h-4 w-4 mr-2" />
          返回
        </Link>

        <h1 className="text-3xl font-bold mb-6">我的简历</h1>

        <div className="grid lg:grid-cols-3 gap-6">
          {/* 左侧：预览 */}
          <div className="lg:col-span-1">
            <Card className="sticky top-24">
              <CardHeader>
                <CardTitle>简历预览</CardTitle>
                <CardDescription>查看你的简历效果</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div>
                    <div className="flex items-center gap-3 mb-4">
                      <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center">
                        <GraduationCap className="h-8 w-8 text-blue-600" />
                      </div>
                      <div>
                        <h3 className="font-bold text-lg">
                          {formData.name || "你的名字"}
                        </h3>
                        <p className="text-sm text-gray-600">
                          {formData.education || "学历"}
                        </p>
                      </div>
                    </div>
                  </div>

                  <div>
                    <h4 className="font-semibold mb-2">可教授科目</h4>
                    <p className="text-sm text-gray-600">
                      {formData.subjects || "未填写"}
                    </p>
                  </div>

                  <div>
                    <h4 className="font-semibold mb-2">教学经验</h4>
                    <p className="text-sm text-gray-600 whitespace-pre-line">
                      {formData.experience || "未填写"}
                    </p>
                  </div>

                  <div>
                    <h4 className="font-semibold mb-2">自我介绍</h4>
                    <p className="text-sm text-gray-600 whitespace-pre-line">
                      {formData.selfIntroduction || "未填写"}
                    </p>
                  </div>

                  <div>
                    <h4 className="font-semibold mb-2">联系方式</h4>
                    <p className="text-sm text-gray-600">
                      {formData.phone || "未填写"}
                    </p>
                    <p className="text-sm text-gray-600">
                      {formData.email || "未填写"}
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* 右侧：表单 */}
          <div className="lg:col-span-2 space-y-6">
            {/* 基本信息 */}
            <Card>
              <CardHeader>
                <CardTitle>基本信息</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid md:grid-cols-2 gap-4">
                  <div>
                    <label className="text-sm font-medium">姓名 *</label>
                    <Input
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      placeholder="请输入姓名"
                    />
                  </div>
                  <div>
                    <label className="text-sm font-medium">性别</label>
                    <select
                      name="gender"
                      value={formData.gender}
                      onChange={handleChange}
                      className="w-full mt-1 px-3 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                    >
                      <option value="">请选择</option>
                      <option value="男">男</option>
                      <option value="女">女</option>
                    </select>
                  </div>
                </div>

                <div className="grid md:grid-cols-2 gap-4">
                  <div>
                    <label className="text-sm font-medium">年龄</label>
                    <Input
                      name="age"
                      type="number"
                      value={formData.age}
                      onChange={handleChange}
                      placeholder="请输入年龄"
                    />
                  </div>
                  <div>
                    <label className="text-sm font-medium">学历 *</label>
                    <select
                      name="education"
                      value={formData.education}
                      onChange={handleChange}
                      className="w-full mt-1 px-3 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                    >
                      <option value="">请选择学历</option>
                      <option value="高中">高中</option>
                      <option value="大专">大专</option>
                      <option value="本科">本科</option>
                      <option value="硕士">硕士</option>
                      <option value="博士">博士</option>
                    </select>
                  </div>
                </div>

                <div className="grid md:grid-cols-2 gap-4">
                  <div>
                    <label className="text-sm font-medium">专业 *</label>
                    <Input
                      name="major"
                      value={formData.major}
                      onChange={handleChange}
                      placeholder="例如：数学、英语、计算机"
                    />
                  </div>
                  <div>
                    <label className="text-sm font-medium">学校 *</label>
                    <Input
                      name="school"
                      value={formData.school}
                      onChange={handleChange}
                      placeholder="请输入学校名称"
                    />
                  </div>
                </div>

                <div className="grid md:grid-cols-2 gap-4">
                  <div>
                    <label className="text-sm font-medium">手机号 *</label>
                    <Input
                      name="phone"
                      type="tel"
                      value={formData.phone}
                      onChange={handleChange}
                      placeholder="请输入手机号"
                    />
                  </div>
                  <div>
                    <label className="text-sm font-medium">邮箱</label>
                    <Input
                      name="email"
                      type="email"
                      value={formData.email}
                      onChange={handleChange}
                      placeholder="请输入邮箱"
                    />
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* 教学信息 */}
            <Card>
              <CardHeader>
                <CardTitle>教学信息</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <label className="text-sm font-medium">可教授科目 *</label>
                  <Input
                    name="subjects"
                    value={formData.subjects}
                    onChange={handleChange}
                    placeholder="例如：小学数学、初中英语、高中物理"
                  />
                  <p className="text-xs text-gray-500 mt-1">多个科目用逗号分隔</p>
                </div>

                <div>
                  <label className="text-sm font-medium">教学经验 *</label>
                  <Textarea
                    name="experience"
                    value={formData.experience}
                    onChange={handleChange}
                    placeholder="请描述你的教学经验，例如：曾经辅导过3名小学生数学，成绩平均提高了20分..."
                    rows={4}
                  />
                </div>

                <div>
                  <label className="text-sm font-medium">自我介绍 *</label>
                  <Textarea
                    name="selfIntroduction"
                    value={formData.selfIntroduction}
                    onChange={handleChange}
                    placeholder="介绍一下自己的优势、性格特点、教学理念等..."
                    rows={4}
                  />
                </div>

                <div>
                  <label className="text-sm font-medium">教学风格</label>
                  <Textarea
                    name="teachingStyle"
                    value={formData.teachingStyle}
                    onChange={handleChange}
                    placeholder="描述你的教学方法、如何与孩子相处等..."
                    rows={3}
                  />
                </div>
              </CardContent>
            </Card>

            <Button
              onClick={handleSave}
              className="w-full"
              size="lg"
            >
              <Save className="h-4 w-4 mr-2" />
              保存简历
            </Button>
          </div>
        </div>
      </div>
    </div>
  )
}
