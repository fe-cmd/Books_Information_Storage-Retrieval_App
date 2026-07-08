import { useEffect, useState } from "react";
import "./CSS/Home.css";

function Home() {

    const [books, setBooks] = useState([]);
    const [subjects, setSubjects] = useState([]);
    const [languages, setLanguages] = useState([]);
    const [statuses, setStatuses] = useState([]);

    const [search, setSearch] = useState("");
    const [subject, setSubject] = useState("");
    const [language, setLanguage] = useState("");
    const [status, setStatus] = useState("");
    const [pageRange, setPageRange] = useState("");
    const [yearRange, setYearRange] = useState("");
    const [limit, setLimit] = useState(10);

    const [selectedBook, setSelectedBook] = useState(null);

    const API = process.env.REACT_APP_API || "";

    // eslint-disable-next-line react-hooks/exhaustive-deps
    useEffect(() => {

        fetchBooks();

        fetch(`${API}/api/subjects`)
            .then(res => res.json())
            .then(data => setSubjects(data.subjects || []));

        fetch(`${API}/api/languages`)
            .then(res => res.json())
            .then(data => setLanguages(data.languages || []));

        fetch(`${API}/api/statuses`)
            .then(res => res.json())
            .then(data => setStatuses(data.statuses || []));

    // eslint-disable-next-line react-hooks/exhaustive-deps
    }, []);

    // eslint-disable-next-line react-hooks/exhaustive-deps
    useEffect(() => {

        fetchBooks();
        
    // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [search, subject, language, status, pageRange, yearRange, limit]);

    function fetchBooks() {

        const params = new URLSearchParams();

        if(search) params.append("search", search);
        if(subject) params.append("subject", subject);
        if(language) params.append("language", language);
        if(status) params.append("status", status);
        if(pageRange) params.append("pageRange", pageRange);
        if(yearRange) params.append("yearRange", yearRange);

        params.append("limit", limit);

        fetch(`${API}/api/books?${params.toString()}`)
            .then(res => res.json())
            .then(data => {

                setBooks(data.books || []);

            });

    }

    return (

        <div className="home">

            <header className="hero">

                <h1>Information Storage & Retrieval System</h1>

                <h2>Engineering Books Inventory</h2>

                <p>

                    Search, retrieve and explore engineering books
                    stored inside the SQLite database.

                </p>

            </header>

            <div className="searchBox">

                <input

                    type="text"

                    placeholder="Search by Title, Author, Subject, ISBN or Keywords..."

                    value={search}

                    onChange={(e)=>setSearch(e.target.value)}

                />

            </div>

            <div className="filters">

                <select

                    value={subject}

                    onChange={(e)=>setSubject(e.target.value)}

                >

                    <option value="">All Subjects</option>

                    {

                        subjects.map((item,index)=>(

                            <option

                                key={index}

                                value={item.Subject}

                            >

                                {item.Subject}

                            </option>

                        ))

                    }

                </select>

                <select

                    value={language}

                    onChange={(e)=>setLanguage(e.target.value)}

                >

                    <option value="">All Languages</option>

                    {

                        languages.map((item,index)=>(

                            <option

                                key={index}

                                value={item.Language}

                            >

                                {item.Language}

                            </option>

                        ))

                    }

                </select>

                <select

                    value={status}

                    onChange={(e)=>setStatus(e.target.value)}

                >

                    <option value="">All Status</option>

                    {

                        statuses.map((item,index)=>(

                            <option

                                key={index}

                                value={item.Status}

                            >

                                {item.Status}

                            </option>

                        ))

                    }

                </select>

                <select

                    value={pageRange}

                    onChange={(e)=>setPageRange(e.target.value)}

                >

                    <option value="">Pages</option>

                    <option value="1-200">1 - 200</option>

                    <option value="201-500">201 - 500</option>

                    <option value="501-1000">501 - 1000</option>

                    <option value="1000+">Above 1000</option>

                </select>

                <select

                    value={yearRange}

                    onChange={(e)=>setYearRange(e.target.value)}

                >

                    <option value="">Year</option>

                    <option value="before2000">Before 2000</option>

                    <option value="2000-2010">2000 - 2010</option>

                    <option value="2011-2020">2011 - 2020</option>

                    <option value="2021+">2021+</option>

                </select>

                <select

                    value={limit}

                    onChange={(e)=>setLimit(e.target.value)}

                >

                    <option value="10">Show 10</option>
                    <option value="20">Show 20</option>
                    <option value="30">Show 30</option>
                    <option value="40">Show 40</option>
                    <option value="50">Show 50</option>

                </select>

            </div>

            <div className="bookGrid">                {

                    books.map((book)=>(

                        <div

                            className="bookCard"

                            key={book.BookID}

                        >

                            <div className="bookImage">

                                <img

                                    src={`${API}/uploads/${book.CoverImage}`}

                                    alt={book.Title}

                                />

                            </div>

                            <div className="bookBody">

                                <div className="bookInfo">

                                    <div>

                                        <strong>Title</strong>

                                        <span>{book.Title}</span>

                                    </div>

                                    <div>

                                        <strong>Author</strong>

                                        <span>{book.Author}</span>

                                    </div>

                                    <div>

                                        <strong>Subject</strong>

                                        <span>{book.Subject}</span>

                                    </div>

                                    <div>

                                        <strong>Publisher</strong>

                                        <span>{book.Publisher}</span>

                                    </div>

                                    <div>

                                        <strong>Year</strong>

                                        <span>{book.Year}</span>

                                    </div>

                                    <div>

                                        <strong>Rating</strong>

                                        <span>{book.Rating}</span>

                                    </div>

                                </div>

                                <button

                                    className="viewBtn"

                                    onClick={()=>setSelectedBook(book)}

                                >

                                    View Book Details

                                </button>

                            </div>

                        </div>

                    ))

                }

            </div>

            {

                selectedBook && (

                    <div

                        className="modalOverlay"

                        onClick={()=>setSelectedBook(null)}

                    >

                        <div

                            className="modal"

                            onClick={(e)=>e.stopPropagation()}

                        >

                            <div className="modalHeader">

                                <h2>

                                    {selectedBook.Title}

                                </h2>

                            </div>

                            <div className="modalContent">

                                <div className="modalImage">

                                    <img

                                        src={`${API}/uploads/${selectedBook.CoverImage}`}

                                        alt={selectedBook.Title}

                                    />

                                </div>

                                <div className="modalDetails">

                                    <p><strong>Author:</strong> {selectedBook.Author}</p>

                                    <p><strong>Genre:</strong> {selectedBook.Genre}</p>

                                    <p><strong>Subject:</strong> {selectedBook.Subject}</p>

                                    <p><strong>ISBN:</strong> {selectedBook.ISBN}</p>

                                    <p><strong>Publisher:</strong> {selectedBook.Publisher}</p>

                                    <p><strong>Year:</strong> {selectedBook.Year}</p>

                                    <p><strong>Pages:</strong> {selectedBook.Pages}</p>

                                    <p><strong>Language:</strong> {selectedBook.Language}</p>

                                    <p><strong>Status:</strong> {selectedBook.Status}</p>

                                    <p><strong>Rating:</strong> {selectedBook.Rating}</p>

                                    <p><strong>Date Added:</strong> {selectedBook.DateAdded}</p>

                                    <p>

                                        <strong>Keywords:</strong>

                                        <br/>

                                        {selectedBook.Keywords}

                                    </p>

                                    <p>

                                        <strong>Description:</strong>

                                        <br/>

                                        {selectedBook.Description}

                                    </p>

                                </div>

                            </div>

                            <button

                                className="closeBtn"

                                onClick={()=>setSelectedBook(null)}

                            >

                                Close

                            </button>

                        </div>

                    </div>

                )

            }

        </div>

    );

}

export default Home;