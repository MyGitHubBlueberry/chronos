# Development process
## Engage

The goal is a simple planner for meetings, tasks, and reminders. It needs
personal and shared calendars, holiday dates, and account access.

Result: the basic scope is defined. Users must:
 - have default calendars
 - have preferences
 - be able to:
      - create calendars
      - create events
      - receivers notifications
      - invite other registered and unregistered users to calendars or events
 - etc.

Extra features come after the basic flow.

## Investigate

The first plan was a database diagram which was originally created for a relational
database, but we have to use non-relational one for this project, so it later served
as a foundation for corresponding schemas in our db.
Then the backend structure and Docker were setup. Those tools are used in the project:

| Choice | Purpose in this project |
| --- | --- |
| MongoDB and Mongoose | Store and structure the data. |
| Docker services | Run each part separately. |
| Zod | Check input before saving. |
| Permissions | Control member actions. |
| RRule | Calculate repeated dates. |
| Luxon | Handle timezone conversion for RRule. |


As a part of investigation stage a Trello board was created. And general responsibilities
and initial tasks were spread amongst team members according to their preferences.

![Trello](./screenshots/trello.png )

Result: a data plan and service structure were created.

## Act

With frontend and backend foundations established, the work begun on the backend.
After transferring authentication from the usof we created the models for
our new non-relational db. Then flow was the same pretty much for each model: 
router, controller with validators and middleware attached to it, as well as 
services, where they were needed. Although backend was the first thing we worked on
it kept changing throughout the project to keep up with frontend needs.

Next stage was the frontend design and scaffolding. We decided to make the site
using Apple's main color scheme and it paid off. In my experience, the lack of 
colors in that color scheme made it easier to work with, which was helpful, as
design is not my strong suit, but I enjoyed the process regardless. For the design
program Penpot was chosen because it looks like Figma, but it's free to use.
I designed components and then built pages for mobile and laptop views as sometimes
they were different. After building the pages, we transferred them over to frontend,
but with my teammate's design changes, which made them look better :)

![Auth](./screenshots/pentop-auth-pages.png )
![Home](./screenshots/pentop-home-pages.png )
![Calendar](./screenshots/pentop-calendar-pages.png )

Result: Working API and frontend for it.
