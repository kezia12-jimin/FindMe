\# FindMe – Missing Persons Reporting and Identification System



\## About the Project



FindMe is a web-based system I developed to help people report missing persons and share information about possible sightings. The main aim of the project is to make it easier for people to access missing-person reports and help bring missing loved ones home.



\## Technologies Used



\- React.js – Frontend development

\- Python – Backend programming

\- Django – Backend framework

\- Django REST Framework – API development

\- SQLite – Database

\- HTML and CSS – Website design



\## Main Features



\- View approved missing-person reports.

\- Search for missing persons by name or location.

\- Submit a missing-person report.

\- Upload a photograph of a missing person.

\- Submit information about possible sightings.

\- Admin can review and approve reports and sightings.

\- Admin can update a missing person's status to Found.



\## Project Structure



\- `backend/` – Django backend and REST API.

\- `frontend/` – React frontend.

\- `README.md` – Project documentation.



\## How to Run the Project



\### Backend



1\. Open the backend folder.

2\. Activate the virtual environment.

3\. Install the required packages:



```bash

pip install -r requirements.txt

```



4\. Run migrations:



```bash

python manage.py migrate

```



5\. Start the Django server:



```bash

python manage.py runserver

```



The backend runs at `http://127.0.0.1:8000/`.



\### Frontend



1\. Open another terminal.

2\. Enter the frontend folder:



```bash

cd frontend

```



3\. Install dependencies:



```bash

npm install

```



4\. Start the development server:



```bash

npm run dev

```



\## API Endpoints



\- `/api/missing-persons/` – View and submit missing-person reports.

\- `/api/sightings/` – View and submit possible sightings.



\## Future Improvements



\- User registration and login.

\- Email notifications.

\- Map integration.

\- More advanced search options.



\## Note



FindMe is intended to support the sharing of missing-person information. It does not replace official police reporting or investigations.



