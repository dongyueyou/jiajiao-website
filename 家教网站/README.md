# 家教平台 - 完整部署教程

## 📋 目录
- [准备工作](#准备工作)
- [注册账号](#注册账号)
- [配置数据库](#配置数据库)
- [部署到Vercel](#部署到vercel)
- [常见问题](#常见问题)

---

## 🎯 准备工作

你需要准备：
- ✅ 一个手机号（用于注册各种账号）
- ✅ 一个邮箱（QQ邮箱、163邮箱都可以）
- ✅ 一个银行卡或支付宝（DeepSeek API可能需要绑定，但可以先用免费额度）

**全部免费！**

---

## 📱 第一步：注册账号（共3个平台）

### 1.1 注册 GitHub

**作用：** 存放代码文件

**操作步骤：**
1. 打开浏览器，输入：`https://github.com/`
2. 点击右上角绿色的「Sign up」按钮
3. 填写信息：
   - Email：填你的邮箱
   - Password：设置一个密码（记住它）
   - Username：设置一个用户名（例如：zhangsan123）
   - 按照提示完成人机验证
4. 验证邮箱：
   - 登录你的邮箱
   - 找到GitHub发送的邮件
   - 点击邮件里的「Verify email address」链接
5. ✅ 完成注册！

---

### 1.2 注册 Supabase

**作用：** 存放用户数据（账号信息、简历、招聘信息等）

**操作步骤：**
1. 打开浏览器，输入：`https://supabase.com/`
2. 点击右上角「Start your project」按钮
3. 选择「Continue with GitHub」（用GitHub登录）
4. 授权GitHub登录
5. 创建新项目：
   - 点击「New Project」
   - 项目名称：输入 `jiajiao-website`
   - 数据库密码：设置一个密码（记住它）
   - 区域：选择「Southeast Asia (Singapore)」
   - 点击「Create new project」
6. 等待几分钟，项目创建完成后：
   - 点击左侧菜单「Settings」→「API」
   - 复制以下信息，保存到记事本：
     - Project URL（以 https:// 开头）
     - anon public key（一串很长的字符）

✅ 完成！

**重要：** 把这两个信息保存好，后面要用！

---

### 1.3 注册 DeepSeek

**作用：** 提供AI聊天功能

**操作步骤：**
1. 打开浏览器，输入：`https://platform.deepseek.com/`
2. 点击右上角「注册」按钮
3. 填写信息：
   - 手机号：填你的手机号
   - 验证码：按提示输入收到的验证码
   - 设置密码
4. 登录后：
   - 点击左侧菜单「API Keys」
   - 点击「Create API Key」
   - 给这个密钥起个名字（例如：jiajiao-ai）
   - 复制这串字符：`sk-xxxxxxxxxxxxxxxxx`
   - ⚠️ **重要：这个密钥只显示一次，立刻复制保存！**

✅ 完成！

**费用说明：**
- 新注册用户有免费额度（足够测试用）
- 用完了可以充值，1块钱能用好几千次

---

## 🗄️ 第二步：配置数据库

### 2.1 创建数据表

1. 登录 Supabase（https://supabase.com/）
2. 进入你刚才创建的 `jiajiao-website` 项目
3. 点击左侧菜单「SQL Editor」
4. 点击「New query」
5. 复制下面的SQL代码，粘贴到编辑器里：

```sql
-- 创建用户表
CREATE TABLE users (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  phone VARCHAR(11) UNIQUE NOT NULL,
  password VARCHAR(255) NOT NULL,
  role VARCHAR(20) NOT NULL, -- 'student' 或 'parent'
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- 创建学生简历表
CREATE TABLE student_profiles (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  user_id UUID REFERENCES users(id) ON DELETE CASCADE,
  name VARCHAR(50),
  gender VARCHAR(10),
  age INTEGER,
  education VARCHAR(50),
  major VARCHAR(100),
  school VARCHAR(100),
  phone VARCHAR(11),
  email VARCHAR(100),
  subjects TEXT,
  experience TEXT,
  self_introduction TEXT,
  teaching_style TEXT,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- 创建招聘信息表
CREATE TABLE job_posts (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  user_id UUID REFERENCES users(id) ON DELETE CASCADE,
  subject VARCHAR(50) NOT NULL,
  grade VARCHAR(50) NOT NULL,
  time VARCHAR(200) NOT NULL,
  location VARCHAR(200) NOT NULL,
  salary VARCHAR(100) NOT NULL,
  requirements TEXT NOT NULL,
  student_info TEXT NOT NULL,
  status VARCHAR(20) DEFAULT 'active', -- 'active' 或 'closed'
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- 创建申请记录表
CREATE TABLE job_applications (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  job_id UUID REFERENCES job_posts(id) ON DELETE CASCADE,
  student_id UUID REFERENCES users(id) ON DELETE CASCADE,
  status VARCHAR(20) DEFAULT 'pending', -- 'pending', 'accepted', 'rejected'
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);
```

6. 点击右下角的「Run」按钮
7. ✅ 看到成功提示就完成了！

---

## 📤 第三步：上传代码到GitHub

### 3.1 创建GitHub仓库

1. 登录 GitHub（https://github.com/）
2. 点击右上角「+」图标 → 选择「New repository」
3. 填写信息：
   - Repository name：输入 `jiajiao-website`
   - Description：可以不填
   - 选择「Public」
   - 点击「Create repository」

---

### 3.2 上传代码（网页版，最简单）

**如果你不会用Git，用这个方法：**

1. 在刚才创建的仓库页面，点击「uploading an existing file」
2. 把这个文件夹里的所有文件拖拽到上传区域
3. 等待上传完成
4. 在页面底部填写提交信息：
   - Add commit message：输入 `Initial commit`
   - 点击绿色的「Commit changes」按钮

✅ 完成！

---

## 🚀 第四步：部署到Vercel

### 4.1 注册Vercel

1. 打开浏览器，输入：`https://vercel.com/`
2. 点击「Sign Up」按钮
3. 选择「Continue with GitHub」（用GitHub登录）
4. 授权GitHub

✅ 完成！

---

### 4.2 导入项目

1. 登录后，点击「Add New...」→「Project」
2. 在「Import Git Repository」下面，找到 `jiajiao-website`
3. 点击「Import」按钮

---

### 4.3 配置环境变量

1. 在「Configure Project」页面，找到「Environment Variables」部分
2. 点击「Add New」，添加以下变量：

| 变量名 | 变量值 | 说明 |
|--------|--------|------|
| `DEEPSEEK_API_KEY` | 你的DeepSeek API密钥 | 第1.3步复制的 `sk-xxxx...` |
| `NEXT_PUBLIC_SUPABASE_URL` | 你的Supabase项目URL | 第1.2步复制的 `https://...` |
| `NEXT_PUBLIC_SUPABASE_ANON_KEY` | 你的Supabase anon key | 第1.2步复制的长字符串 |

3. 每添加完一个，点击「Save」

---

### 4.4 开始部署

1. 确认所有信息正确后，点击「Deploy」按钮
2. 等待几秒钟（第一次会慢一些，可能要2-3分钟）
3. 看到「Congratulations!」就成功了！

---

### 4.5 获取你的网站地址

1. 部署成功后，你会看到一个网址，例如：
   `https://jiajiao-website.vercel.app`
2. ✅ **恭喜！你的网站上线了！**
3. 点击这个网址，就能看到你的家教平台了！

---

## 🎉 完成！

现在你可以：
1. 打开网址，访问你的家教平台
2. 注册账号，测试所有功能
3. 分享网址给其他人使用

---

## ❓ 常见问题

### Q1: 部署后访问404错误？
**A:** 检查代码是否都上传了，特别是 `app` 文件夹

### Q2: AI功能不工作？
**A:** 检查环境变量 `DEEPSEEK_API_KEY` 是否正确填入

### Q3: 注册/登录不成功？
**A:** 检查 Supabase 数据库是否配置正确，环境变量是否填对

### Q4: 想修改网站内容？
**A:**
1. 在本地修改代码
2. 重新上传到GitHub
3. Vercel会自动重新部署

### Q5: 网址太长了，想改成短一点的？
**A:**
1. 登录 Vercel
2. 进入项目设置
3. 点击「Domains」
4. 可以添加自定义域名（需要自己有域名）

---

## 💰 费用说明

| 项目 | 费用 |
|------|------|
| GitHub | 免费 |
| Supabase | 免费（500MB存储够用） |
| Vercel | 免费（100GB流量/月） |
| DeepSeek API | 新用户免费，用完按量付费（1块钱≈几千次） |
| **总计** | **0元**（测试阶段完全免费） |

---

## 📞 需要帮助？

如果遇到问题：
1. 仔细检查每一步是否按教程做
2. 确认所有密钥和配置都正确填入
3. 等待几分钟后刷新页面再试

**祝你成功！🎉**
