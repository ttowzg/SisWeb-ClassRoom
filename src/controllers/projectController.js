//---CRUD---
//CREATE
//READ
//UPDATE
//DELETE

import { prisma } from "../database/client.js";

export default class ProjectController {
  async getAll(request, response) {
    const projects = await prisma.project.findMany();
    return response.json(projects);
  }

  async create(request, response) {
    // request.body -> JSON
    // /api/projects/2 -> GET: params
    // /api/projects?id=2 -> GET: query

    const { name } = request.body;

    // Model/DTO (domain)/Parser -> validações
    if (name === "") {
      return response.status(400).json({
        message: "Invalid data.",
      });
    }
    //Sanitização

    // Persistência
    //Service -> respository -> save();
    const project = await prisma.project.create({
      data: {
        name,
      },
    });

    console.log(name);
    return response.status(201).json(project);
  }

  async getById(request, response) {
    // params: /api/project/2 -> /api/projects/{id}

    try {
      const { id } = request.params;
      const project = await prisma.project.findFirstOrThrow({
        where: {
          id: parseInt(id),
        },
      });

      return response.json(project);
    } catch (error) {
      return response.status(400).json({
        message: "invalid ID.",
        error,
      });
    }
  }

  async getByName(request, response) {
    const { name } = request.params;

    const project = await prisma.project.findMany({
      where: {
        name: {
          contains: name,
        },
      },
    });

    if (project.length === 0) {
      return response.status(404).json({
        message: `there is no project with name like '${name}'`,
        error,
      });
    }
    return response.json(project);
  }

  async update(request, response) {
    const { id, name } = request.body;

    try {
      const project = await prisma.project.update({
        where: {
          id,
        },

        data: {
          name,
        },
      });

      response.status(201).json(project);
    } catch (error) {
      response.status(400).json({
        message: "Invalid resquest.",
        error,
      });
    }
  }

  async delete(request, response) {
    const { id } = request.body;
    try {
      const project = await prisma.project.delete({
        where: {
          id,
        },
      });

      return response.json({
        message: "Project has been deleted.",
        project,
      });
    } catch (error) {
      return response.status(400).json({
        message: "Invalid request",
        id,
        error,
      });
    }
  }
}
