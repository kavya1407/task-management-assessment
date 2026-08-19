\# Task Management System



A full-stack Task Management System developed as part of a Full Stack Developer technical assessment.



The application allows users to create, view, update, complete, search, filter, and delete tasks through a modern web interface backed by a REST API and PostgreSQL database.



\---



\## 🚀 Features



\### Authentication

\- Guest user authentication

\- Automatic guest user creation

\- User-specific tasks



\### Task Management

\- Create tasks

\- View all tasks

\- Update tasks

\- Delete tasks

\- Mark tasks as completed

\- Change task status

\- Set task priority

\- Add task descriptions



\### Search \& Filtering

\- Search tasks by title or description

\- Filter tasks by status

\- Filter tasks by priority

\- Clear filters



\### User Interface

\- Responsive dashboard

\- Dark mode

\- Light mode

\- Theme preference persists after refresh

\- Loading states

\- Error handling

\- Form validation



\### Backend

\- RESTful API

\- PostgreSQL database

\- Prisma ORM

\- Request validation

\- Modular NestJS architecture



\---



\## 🛠️ Tech Stack



\### Frontend



\- Next.js 16

\- React

\- TypeScript

\- CSS



\### Backend



\- NestJS

\- TypeScript

\- Prisma ORM

\- PostgreSQL

\- class-validator

\- class-transformer



\### Database



\- PostgreSQL 17



\---



\## 📁 Project Structure



```text

task-management-assessment/

│

├── README.md

├── .gitignore

│

├── backend/

│   ├── prisma/

│   │   └── schema.prisma

│   │

│   ├── src/

│   │   ├── auth/

│   │   │   ├── auth.controller.ts

│   │   │   ├── auth.service.ts

│   │   │   └── auth.module.ts

│   │   │

│   │   ├── tasks/

│   │   │   ├── tasks.controller.ts

│   │   │   ├── tasks.service.ts

│   │   │   └── tasks.module.ts

│   │   │

│   │   ├── prisma/

│   │   │   ├── prisma.service.ts

│   │   │   └── prisma.module.ts

│   │   │

│   │   ├── app.module.ts

│   │   └── main.ts

│   │

│   ├── package.json

│   └── tsconfig.json

│

└── frontend/

&#x20;   ├── src/

&#x20;   │   ├── app/

&#x20;   │   │   ├── dashboard/

&#x20;   │   │   │   └── page.tsx

&#x20;   │   │   ├── page.tsx

&#x20;   │   │   └── globals.css

&#x20;   │   │

&#x20;   │   └── lib/

&#x20;   │       └── api.ts

&#x20;   │

&#x20;   ├── package.json

&#x20;   └── tsconfig.json

