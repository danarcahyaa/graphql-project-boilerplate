// prisma/seed.ts
import { PrismaClient } from '@prisma/client';
const prisma = new PrismaClient();

async function main() {
    // 1. Buat User (Author)
    const user = await prisma.user.upsert({
        where: { id: 'user-1' },
        update: {},
        create: {
            id: 'user-1',
            name: 'Admin',
            email: 'admin@mail.com',
            password: 'hashedpassword',
        },
    });

    // 2. Buat Kategori
    const cat1 = await prisma.categories.upsert({
        where: { id: 'cat-1' },
        update: {},
        create: { id: 'cat-1', name: 'Science Fiction' },
    });

    // 3. Buat Buku & Hubungkan ke Kategori melalui BookCategories
    await prisma.book.upsert({
        where: { id: 'book-1' },
        update: {},
        create: {
            id: 'book-1',
            title: 'Dune',
            body: 'A great sci-fi novel',
            coverUrl: 'https://example.com/dune.jpg',
            totalPage: 500,
            authorId: user.id,
            bookCategories: {
                create: [
                    { categoryId: cat1.id } // Ini cara menghubungkannya
                ]
            }
        },
    });
}

main().finally(() => prisma.$disconnect());