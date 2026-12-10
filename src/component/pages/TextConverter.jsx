import React, { useState } from 'react'
import './TextConverter.css'

export default function TextConverter() {

    let [text, setChange] = useState("");


    let changeUpper = () => {
        let change = text.toLocaleUpperCase()
        setChange(change);
    }

    let changeLower = () => {
        let change = text.toLocaleLowerCase()
        setChange(change);
    }

    let CpoyText = () => {
        navigator.clipboard.writeText(text)
        alert("text succesfully copy")
    }

    let ClearText = () => {
        setChange("")
    }


    let [font, setFont] = useState("Arial");
    let changeFont = (e) => {

        setFont(e.target.value)

    }

    return (
        <main className="text-converter-page">
            <section className="text-converter-card" aria-labelledby="converter-title">
                <header className="converter-header">
                    <div>
                        <span className="converter-eyebrow">TEXT TOOL</span>
                        <h1 id="converter-title">Text Converter</h1>
                    </div>
                    <span className="character-count">{text.length} characters</span>
                </header>

                <div className="converter-editor">
                    <textarea
                        style={{ fontFamily: font }}
                        value={text}
                        onChange={(e) => { setChange(e.target.value) }}
                        placeholder="Type or paste your text here..."
                        aria-label="Text to convert"
                    />
                </div>

                <div className="converter-toolbar">
                    <div className="converter-actions">
                        <button type="button" onClick={changeUpper}>UPPERCASE</button>
                        <button type="button" onClick={changeLower}>lowercase</button>
                        <button type="button" onClick={CpoyText}>Copy Text</button>
                        <button className="clear-button" type="button" onClick={ClearText}>Clear Text</button>
                    </div>

                    <label className="font-control">
                        <span>Select Font</span>
                        <select value={font} onChange={changeFont}>
                            <option value="Arial">Arial</option>
                            <option value="Georgia">Georgia</option>
                            <option value="Verdana">Verdana</option>
                            <option value="Courier New">Courier New</option>
                            <option value="Times New Roman">Times New Roman</option>
                            <option value="Impact">Impact</option>
                            <option value="Trebuchet MS">Trebuchet MS</option>
                        </select>
                    </label>
                </div>
            </section>
        </main>
    )
}
