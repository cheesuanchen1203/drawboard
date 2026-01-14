# GitHub 上传指南

## 步骤 1：配置 Git 用户信息（首次使用需要）

在终端中运行以下命令，替换为你的信息：

```bash
git config --global user.name "你的名字"
git config --global user.email "你的邮箱@example.com"
```

或者只为这个项目配置（不设置全局）：

```bash
git config user.name "你的名字"
git config user.email "你的邮箱@example.com"
```

## 步骤 2：提交代码到本地仓库

代码已经添加到暂存区，现在需要提交：

```bash
cd E:\CODE\project\drawborad
git commit -m "初始提交：电子黑板画图应用"
```

## 步骤 3：在 GitHub 上创建新仓库

1. 登录 GitHub（https://github.com）
2. 点击右上角的 "+" 号，选择 "New repository"
3. 填写仓库信息：
   - Repository name: `drawboard`（或你喜欢的名字）
   - Description: `一个仿真的电子黑板画图应用`
   - 选择 Public（公开）或 Private（私有）
   - **不要**勾选 "Initialize this repository with a README"（我们已经有了）
4. 点击 "Create repository"

## 步骤 4：连接本地仓库到 GitHub

创建仓库后，GitHub 会显示设置说明。运行以下命令（替换 `YOUR_USERNAME` 为你的 GitHub 用户名）：

```bash
cd E:\CODE\project\drawborad
git remote add origin https://github.com/YOUR_USERNAME/drawboard.git
git branch -M main
git push -u origin main
```

## 步骤 5：验证上传

上传完成后，刷新 GitHub 页面，你应该能看到所有文件已经上传成功！

## 后续更新代码

如果之后修改了代码，使用以下命令更新 GitHub：

```bash
git add .
git commit -m "描述你的更改"
git push
```

## 使用 SSH（可选，更安全）

如果你配置了 SSH 密钥，可以使用 SSH 地址：

```bash
git remote add origin git@github.com:YOUR_USERNAME/drawboard.git
```

## 常见问题

**Q: 提示需要身份验证？**
A: GitHub 现在使用 Personal Access Token（个人访问令牌）而不是密码。在 GitHub Settings > Developer settings > Personal access tokens 创建令牌。

**Q: 如何修改远程仓库地址？**
A: 
```bash
git remote set-url origin https://github.com/YOUR_USERNAME/drawboard.git
```
