// users.controller.ts
import { Controller, Get, Post, Param, Body, Put, Delete, Query, ParseUUIDPipe } from "@nestjs/common";
import { UsersService } from "./users.service";
import { User } from "./users.entity";
import { CreateUserDto } from "./dto/create-user.dto";
import { validateUser } from "src/utils/validate";

@Controller("users")
export class UsersController {
  constructor(private readonly usersService: UsersService) {}

  @Get()
  async findAll(@Query("page") page = 1, @Query("limit") limit = 5) {
    return await this.usersService.findAll(Number(page), Number(limit));
  }

  @Get(":id")
  async findOne(@Param("id", ParseUUIDPipe) id: string) {
    return await this.usersService.findOne(id);
  }

  @Post()
  async addOne(@Body() createUser: CreateUserDto) {
    return await this.usersService.addOne(createUser);
  }

  

  @Put(":id")
  async update(@Param("id", ParseUUIDPipe) id: string, @Body() updateUser: CreateUserDto) {
    return await this.usersService.update(id, updateUser);
  }

  @Delete(":id")
  async remove(@Param("id", ParseUUIDPipe) id: string) {
    return await this.usersService.remove(id);
  }
}
