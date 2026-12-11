# FindMe – Missing Persons Reporting and Identification System

## 1. Introduction

FindMe is a web-based system that I developed to help people share information about missing persons. The main idea behind this project is to make it easier for families and members of the public to report missing individuals, search for information and share possible sightings.

I developed this system because finding a missing person can be difficult, especially when information is scattered across different platforms. FindMe provides one platform where this information can be submitted, viewed and managed.

## 2. Objectives of the Project

The main objectives of FindMe are:

- To provide a platform where people can report missing persons.
- To make information about missing individuals easier to access.
- To allow users to search for missing persons by name or location.
- To allow members of the public to submit possible sightings.
- To enable administrators to review and approve submitted reports.
- To encourage communities to participate in helping find missing people.

## 3. Main Features

The system has several features, including:

- **Report Missing Persons:** Users can submit details about a missing individual.
- **Photo Uploads:** Users can upload photographs to help identify missing persons.
- **Search Function:** Users can search for missing persons using their names or last known locations.
- **View Details:** Users can view more information about a reported missing person.
- **Report a Sighting:** Users can submit information when they believe they have seen someone listed on the platform.
- **Administrator Management:** Administrators can review submissions and approve or manage reports.
- **Status Updates:** Administrators can update the status of a missing-person report.

## 4. Technologies I Used

For this project, I used the following technologies:

**Frontend**
- React.js
- JavaScript
- HTML
- CSS
- Vite

**Backend**
- Python
- Django
- Django REST Framework

**Database**
- SQLite

I used React to develop the user interface and Django REST Framework to handle the backend and API operations. The frontend communicates with the backend through REST APIs.

## 5. How the System Works

A user can visit the website and view approved missing-person reports. They can also search for a particular person or submit a new missing-person report.

When a report is submitted, it is stored in the database and awaits administrator approval before appearing publicly.

If someone believes they have seen a missing person, they can submit a sighting report by providing the location, date, time and description of what they observed.

The administrator can access the Django administration panel to review and approve both missing-person reports and sighting submissions.

## 6. Project Structure

The project is divided into two main parts:

- **Frontend:** Contains the React application and its user interface.
- **Backend:** Contains the Django project, database models, serializers, views and API endpoints.

## 7. Installation and Setup

To run the project locally, follow these steps.

### Backend Setup

Open a terminal and navigate to the backend folder:

```bash
cd backend
```

Create a virtual environment:

```bash
python -m venv venv
```

Activate it on Windows:

```powershell
venv\Scripts\activate
```

Install the required packages:

```bash
pip install django djangorestframework django-cors-headers Pillow
```

Apply database migrations:

```bash
python manage.py migrate
```

Start the Django server:

```bash
python manage.py runserver
```

### Frontend Setup

Open another terminal and navigate to the frontend folder:

```bash
cd frontend
```

Install the dependencies:

```bash
npm install
```

Start the React development server:

```bash
npm run dev
```

Open the local URL displayed in the terminal to access the website.

## 8. API Endpoints

The system uses the following API endpoints:

| Method | Endpoint | Purpose |
|---|---|---|
| GET | /api/missing-persons/ | View approved missing-person reports |
| POST | /api/missing-persons/ | Submit a missing-person report |
| GET | /api/sightings/ | View approved sighting reports |
| POST | /api/sightings/ | Submit a sighting report |

## 9. Administrator Panel

I used Django's built-in administration panel to manage the information submitted through the system.

The administrator can review reports, approve submissions and update the status of missing persons.

The admin panel can be accessed locally through:

`http://127.0.0.1:8000/admin/`

## 10. Future Improvements

In the future, I would like to improve FindMe by adding:

- User registration and login.
- Email notifications for report updates.
- More advanced search and filtering options.
- Map integration to show last known locations.
- Additional security and verification features.

## 11. Conclusion

Developing FindMe has helped me apply what I have learned in web development, particularly React, Python, Django and database management.

The project demonstrates how technology can be used to make information sharing easier and encourage community participation in helping locate missing persons.

**Note:** FindMe is intended to support information sharing and does not replace official missing-person reports or police investigations.