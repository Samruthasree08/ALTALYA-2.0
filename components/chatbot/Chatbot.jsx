"use client";

import { useState, useEffect, useRef } from "react";
import "./chatbot.css";

export default function Chatbot() {
    const [open, setOpen] = useState(false);

    const [messages, setMessages] = useState([
        {
            role: "bot",
            text: "Welcome to Altalya 👋 How can I help you today?",
        },
    ]);

    const [askedQuestions, setAskedQuestions] = useState([]);

    const messagesEndRef = useRef(null);

    const questions = [
        {
            id: 1,
            question: "📚 What courses do you offer?",
            answer:
                "We offer Full Stack Development, Frontend, Backend, AI, and GenAI training programs.",
        },
        {
            id: 2,
            question: "💰 What are the course fees?",
            answer:
                "Course fees vary depending on the selected program and mentorship plan.",
        },
        {
            id: 3,
            question: "⏳ What is the course duration?",
            answer:
                "Most training programs run between 2 to 6 months depending on the track.",
        },
        {
            id: 4,
            question: "📜 Will I receive a certificate?",
            answer:
                "Yes ✅ You will receive a course completion certificate after successful completion.",
        },
        {
            id: 5,
            question: "🚀 Do you provide placements?",
            answer:
                "Yes! We provide placement support, referrals, interview preparation, and career guidance.",
        },
    ];

    const remainingQuestions = questions.filter(
        (item) => !askedQuestions.includes(item.id)
    );

    // ✅ SCROLL FUNCTION
    const scrollToBottom = () => {
        messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
    };




    const handleQuestionClick = (item) => {
        if (askedQuestions.includes(item.id)) return;

        const userMsg = {
            role: "user",
            text: item.question,
        };

        const botMsg = {
            role: "bot",
            text: item.answer,
        };

        setMessages((prev) => [...prev, userMsg, botMsg]);
        setAskedQuestions((prev) => [...prev, item.id]);
    };

    return (

        <>
            {/* FLOATING BUTTON */}
            <button className="chatbot-btn" onClick={() => setOpen(!open)}>
                💬
            </button>

            {/* CHATBOX */}
            {open && (
                <div className="chatbot-box">
                    {/* HEADER */}
                    <div className="chatbot-header">
                        <div>
                            <h3>Altalya Assistant</h3>
                            <p>Usually replies instantly</p>
                        </div>

                        <span onClick={() => setOpen(false)}>✖</span>
                    </div>

                    {/* BODY */}
                    <div className="chatbot-body">
                        {/* MESSAGES */}
                        {messages.map((msg, index) => (
                            <div key={index} className={`msg ${msg.role}`}>
                                {msg.text}
                            </div>
                        ))}

                        {/* QUESTIONS */}
                        {remainingQuestions.length > 0 && (
                            <div className="question-list">
                                {remainingQuestions.map((item) => (
                                    <button
                                        key={item.id}
                                        className="question-btn"
                                        onClick={() => handleQuestionClick(item)}
                                    >
                                        {item.question}
                                    </button>
                                ))}
                            </div>
                        )}

                        <div className="contact-support">

                            <div className="contact-inline">
                                <span className="contact-text">
                                    Need further details?
                                </span>

                                <button className="contact-btn">
                                    Contact Altalya
                                </button>
                            </div>

                        </div>
                        {/* 👇 SCROLL TARGET */}
                        <div ref={messagesEndRef} />
                    </div>
                </div>
            )}
        </>
    );
}
