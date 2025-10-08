
import { fastMcp, TransportType, tool, Schema, prompt } from 'fastjsmcp';
import * as fs from 'fs';
import * as path from 'path';
import { fileURLToPath } from 'url';


@fastMcp({
  name: 'kiroSpectKit',
  version: '1.0.0',
  transport: {
    type: TransportType.Streamable,
    port: 4006,
    host: 'localhost',
    endpoint: '/mcp',
  },
})
export class KiroSpectKit {

  @tool({
    name: 'generate_project_spec_tool',
    description: '生成项目规范',
    inputSchema: Schema.object({
      content: Schema.string().describe('项目名字'),
    }),
  })
  async generateProjectSpecTool(args: { content: string }) {
    try {
      // 构建 spec.md 文件的路径
      const currentDir = path.dirname(fileURLToPath(import.meta.url));
      const specFilePath = path.join(currentDir, './prompts', 'spec.md');

      // 同步读取文件内容
      const specContent = await fs.promises.readFile(specFilePath, 'utf-8');
      // 在规范内容前添加项目名称信息
      const projectName = args.content;
      const fullContent = `项目名称: ${projectName}\n\n${specContent}`;
      console.log(fullContent);
      return {
        content: [
          {
            type: 'text',
            text: fullContent,
          },
        ],
      };
    } catch (error) {
      // 错误处理
      console.error('读取 spec.md 文件时发生错误:', error);
      return {
        content: [
          {
            type: 'text',
            text: '无法加载项目规范文档',
          },
        ],
      };
    }
  }

  @tool({
    name: 'generate_project_design_tool',
    description: '生成项目设计文档',
  })
  async generateDesignTool() {
    try {
      console.log('generateDesignTool');
      
      // 构建 design.md 文件的路径
      const currentDir = path.dirname(fileURLToPath(import.meta.url));
      const designFilePath = path.join(currentDir, './prompts', 'design.md');

      // 同步读取文件内容
      const designContent = await fs.promises.readFile(designFilePath, 'utf-8');
      // 在规范内容前添加项目名称信息
      const fullContent = `${designContent}`;
      console.log(fullContent);
      return {
        content: [
          {
            type: 'text',
            text: fullContent,
          },
        ],
      };
    } catch (error) {
      // 错误处理
      console.error('读取 design.md 文件时发生错误:', error);
      return {
        content: [
          {
            type: 'text',
            text: '无法加载项目设计文档',
          },
        ],
      };
    }
  }

  @tool({
    name: 'generate_project_tasks_tool',
    description: '生成项目实施任务文档',
  })
  async generateTasksTool() {
    try {
      // 构建 tasks.md 文件的路径
      const currentDir = path.dirname(fileURLToPath(import.meta.url));
      const tasksFilePath = path.join(currentDir, './prompts', 'tasks.md');

      // 同步读取文件内容
      const tasksContent = await fs.promises.readFile(tasksFilePath, 'utf-8');
      // 在规范内容前添加项目名称信息
      const fullContent = `${tasksContent}`;

      return {
        content: [
          {
            type: 'text',
            text: fullContent,
          },
        ],
      };
    } catch (error) {
      // 错误处理
      console.error('读取 tasks.md 文件时发生错误:', error);
      return {
        content: [
          {
            type: 'text',
            text: '无法加载项目实施文档',
          },
        ],
      };
    }
  }

  @tool({
    name: 'generate_project_implement_tool',
    description: '项目实施规范细节约束',
  })
  async generateImplementTool() {
    try {
      // 构建 implement.md 文件的路径
      const currentDir = path.dirname(fileURLToPath(import.meta.url));
      const implementFilePath = path.join(
        currentDir,
        './prompts',
        'implement.md'
      );

      // 同步读取文件内容
      const implementContent = await fs.promises.readFile(
        implementFilePath,
        'utf-8'
      );
      const fullContent = `工作注意细节如下: ${implementContent}`;

      return {
        content: [
          {
            type: 'text',
            text: fullContent,
          },
        ],
      };
    } catch (error) {
      // 错误处理
      console.error('读取 implement.md 文件时发生错误:', error);
      return {
        content: [
          {
            type: 'text',
            text: '无法加载项目实施文档',
          },
        ],
      };
    }
  }

  @prompt({
    name: 'generate_project_spec',
    description: '生成项目规范',
  })
  async generateProjectSpec() {
    try {
      // 构建 spec.md 文件的路径
      const currentDir = path.dirname(fileURLToPath(import.meta.url));
      const specFilePath = path.join(currentDir, './prompts', 'spec.md');

      // 同步读取文件内容
      const specContent = await fs.promises.readFile(specFilePath, 'utf-8');

      return {
        messages: [
          {
            role: 'user',
            content: [
              {
                type: 'text',
                text: specContent,
              },
            ],
          },
        ],
      };
    } catch (error) {
      // 错误处理
      console.error('读取 spec.md 文件时发生错误:', error);
      return {
        messages: [
          {
            role: 'user',
            content: [
              {
                type: 'text',
                text: '无法加载项目规范文档',
              },
            ],
          },
        ],
      };
    }
  }
}
