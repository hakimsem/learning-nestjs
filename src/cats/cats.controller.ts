
import { Controller, Get, Post, Header, Param, HostParam } from '@nestjs/common';

@Controller('cats')
export class CatsController {
    @Post()
    @Header('cache-control', 'no-store')
    create(): string {
        return 'This action adds a new cat';
    }

    
    @Get(':id')
    findOne(@Param('id') id: string): string {
    return `This action returns a #${id} cat`;
    }


    @Get()
    async findAll(): Promise<any[]> {
        return [];
    }
}

@Controller({ host: ':account.example.com' }) // Added : to make 'account' a variable
export class AdminController {
    @Get()
    index(@HostParam('account') account: string): string { // Decorator goes here
        return `Welcome to the admin panel for ${account}`;
    }
}
