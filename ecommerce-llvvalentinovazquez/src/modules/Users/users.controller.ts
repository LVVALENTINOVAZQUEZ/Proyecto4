
import { Controller, Get, Post, Param, Body, Put, Delete, Query, ParseUUIDPipe, UseGuards, Req } from "@nestjs/common";
import { UsersService } from "./users.service";
import { User } from "./users.entity";
import { CreateUserDto } from "./dto/create-user.dto";
import { validateUser } from "src/utils/validate";
import { AuthGuard } from "../Auth/guards/auth.guard";
import { RolesGuard } from "../Auth/guards/roles.guard";
import { Roles } from "src/decorators/roles/roles.decorator";
import { Role } from "src/enum/roles.enum";
import { ApiBearerAuth, ApiOperation, ApiResponse, ApiTags } from "@nestjs/swagger";
import { UpdateUserDto } from "./dto/update-user.dto";
import { UserWithOrdersSummary } from "./users.repository";


@ApiTags('Usuarios - Endpoints')
@Controller("users")
export class UsersController {
  constructor(private readonly usersService: UsersService) {}

  @Get()
  @Roles(Role.Admin)
  @UseGuards(AuthGuard, RolesGuard)
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Obtener lista de usuarios' })
  @ApiResponse({ 
     status: 200,
     description: 'Lista de usuarios obtenida correctamente.'
     })
     @ApiResponse({ status: 401, description: 'No autorizado.' })
  async getUsersList(
    @Query("page") page: number = 1,
    @Query("limit") limit: number = 5
  ) {
    return await this.usersService.findAll(page, limit);
  }
  







  @Get(':id')
  @UseGuards(AuthGuard)
  async findOne(@Param('id', ParseUUIDPipe) id: string) {
    return await this.usersService.findOne(id);
  }



  

  @Put(":id")
  @UseGuards(AuthGuard)
  async update(
    @Param("id", ParseUUIDPipe) id: string,
     @Body() updateUser: UpdateUserDto
    ) : Promise<string | UserWithOrdersSummary> {

    return await this.usersService.update(id, updateUser);
  }

@Put(":id")
updateUser(@Param("id") id: string, @Body()updateUser: UpdateUserDto) {
  return this.usersService.update(id, updateUser);
}




  @Delete(":id")
  @UseGuards(AuthGuard)
  async remove(@Param("id", ParseUUIDPipe) id: string) {
    return await this.usersService.remove(id);
  }
}
