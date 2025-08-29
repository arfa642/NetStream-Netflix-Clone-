const TMDBBEARTOCKEN='Bearer eyJhbGciOiJIUzI1NiJ9.eyJhdWQiOiIzY2I1OTNhMjMwNDVjNDcyYWNkYjYxMWY1NDNmNzVkZiIsIm5iZiI6MTc1NjMwMjY0MS40NDksInN1YiI6IjY4YWYwZDMxNjZmZTIwZTk5ZGIzNzE5MSIsInNjb3BlcyI6WyJhcGlfcmVhZCJdLCJ2ZXJzaW9uIjoxfQ.Un8CS11EdNZlU3-I1DB_3fE-LeY7vd7pKwIPkz8la7k'
export const TMDBURL1= `https://api.themoviedb.org/3/person/`
export const TMDBURL2= `?language=en-US&page=1`

export const options = {
  method: 'GET',
  headers: {
    accept: 'application/json',
    Authorization: TMDBBEARTOCKEN
     }
};