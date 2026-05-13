import './App.css'
import { useState, useEffect } from 'react'

function App() {
  const [tasks, setTasks] = useState(() => {
    const savedTasks = localStorage.getItem('managerTasks')

    return savedTasks
      ? JSON.parse(savedTasks)
      : {
          staffing: false,
          firepits: false,
          beachy: false,
          tablets: false,
          tables: false,
          patio: false,
          tickets: false,
          variances: false,
          recap: false,
          passoff: false,
          firepitSetup: false,
          firepitHeaters: false,
          firepitReservations: false,
        }
  })

  const [notes, setNotes] = useState(() => {
    return localStorage.getItem('managerNotes') || ''
  })

  const [managerName, setManagerName] = useState(() => {
    return localStorage.getItem('managerName') || ''
  })

  const [shiftType, setShiftType] = useState(() => {
    return localStorage.getItem('shiftType') || ''
  })

  const [weatherNotes, setWeatherNotes] = useState(() => {
    return localStorage.getItem('weatherNotes') || ''
  })

  useEffect(() => {
    localStorage.setItem(
      'managerTasks',
      JSON.stringify(tasks)
    )
  }, [tasks])

  useEffect(() => {
    localStorage.setItem('managerNotes', notes)
  }, [notes])

  useEffect(() => {
    localStorage.setItem('managerName', managerName)
  }, [managerName])

  useEffect(() => {
    localStorage.setItem('shiftType', shiftType)
  }, [shiftType])

  useEffect(() => {
    localStorage.setItem('weatherNotes', weatherNotes)
  }, [weatherNotes])

  const totalTasks = Object.keys(tasks).length

  const completedTasks = Object.values(tasks).filter(
    (task) => task === true
  ).length

  const progressPercent = Math.round(
    (completedTasks / totalTasks) * 100
  )

  const handleCheckbox = (task) => {
    setTasks({
      ...tasks,
      [task]: !tasks[task],
    })
  }

  const generateRecap = () => {
    const completed = Object.entries(tasks)
      .filter(([key, value]) => value)
      .map(([key]) => key)

    const currentDate = new Date().toLocaleString()

    alert(`
Manager Nightly Recap

Date:
${currentDate}

Manager:
${managerName}

Shift:
${shiftType}

Weather / Occupancy:
${weatherNotes}

Progress:
${progressPercent}% Complete

Completed Tasks:
${completed.join(', ')}

Manager Notes:
${notes}
    `)
  }

  const clearShift = () => {
    localStorage.removeItem('managerTasks')
    localStorage.removeItem('managerNotes')
    localStorage.removeItem('managerName')
    localStorage.removeItem('shiftType')
    localStorage.removeItem('weatherNotes')

    setTasks({
      staffing: false,
      firepits: false,
      beachy: false,
      tablets: false,
      tables: false,
      patio: false,
      tickets: false,
      variances: false,
      recap: false,
      passoff: false,
      firepitSetup: false,
      firepitHeaters: false,
      firepitReservations: false,
    })

    setNotes('')
    setManagerName('')
    setShiftType('')
    setWeatherNotes('')
  }

  return (
    <div className="app">
      <h1>Manager Daily Tasks</h1>

      <div className="section">
        <h2>Shift Information</h2>

        <input
          type="text"
          placeholder="Manager on Duty"
          className="text-input"
          value={managerName}
          onChange={(e) => setManagerName(e.target.value)}
        />

        <input
          type="text"
          placeholder="Shift Type (AM / PM)"
          className="text-input"
          value={shiftType}
          onChange={(e) => setShiftType(e.target.value)}
        />

        <input
          type="text"
          placeholder="Weather / Occupancy Notes"
          className="text-input"
          value={weatherNotes}
          onChange={(e) => setWeatherNotes(e.target.value)}
        />
      </div>

      <div className="section">
        <h2>Shift Progress</h2>

        <div className="progress-bar">
          <div
            className="progress-fill"
            style={{ width: `${progressPercent}%` }}
          ></div>
        </div>

        <p>
          {completedTasks} of {totalTasks} tasks completed
        </p>

        <p>{progressPercent}% Complete</p>
      </div>

      <div className="section">
        <h2>Opening Tasks</h2>

        <label>
          <input
            type="checkbox"
            checked={tasks.staffing}
            onChange={() => handleCheckbox('staffing')}
          />
          Review staffing
        </label>

        <label>
          <input
            type="checkbox"
            checked={tasks.firepits}
            onChange={() => handleCheckbox('firepits')}
          />
          Check firepit rentals
        </label>

        <label>
          <input
            type="checkbox"
            checked={tasks.beachy}
            onChange={() => handleCheckbox('beachy')}
          />
          Check Beachy / IG
        </label>

        <label>
          <input
            type="checkbox"
            checked={tasks.tablets}
            onChange={() => handleCheckbox('tablets')}
          />
          Check tablets and printers
        </label>
      </div>

      <div className="section">
        <h2>Mid Shift Tasks</h2>

        <label>
          <input
            type="checkbox"
            checked={tasks.tables}
            onChange={() => handleCheckbox('tables')}
          />
          Touch tables
        </label>

        <label>
          <input
            type="checkbox"
            checked={tasks.patio}
            onChange={() => handleCheckbox('patio')}
          />
          Monitor patio service
        </label>

        <label>
          <input
            type="checkbox"
            checked={tasks.tickets}
            onChange={() => handleCheckbox('tickets')}
          />
          Check ticket times
        </label>
      </div>

      <div className="section">
        <h2>Firepit Operations</h2>

        <label>
          <input
            type="checkbox"
            checked={tasks.firepitSetup}
            onChange={() => handleCheckbox('firepitSetup')}
          />
          Verify firepit setup
        </label>

        <label>
          <input
            type="checkbox"
            checked={tasks.firepitHeaters}
            onChange={() => handleCheckbox('firepitHeaters')}
          />
          Check heaters and propane
        </label>

        <label>
          <input
            type="checkbox"
            checked={tasks.firepitReservations}
            onChange={() => handleCheckbox('firepitReservations')}
          />
          Review firepit reservations
        </label>
      </div>

      <div className="section">
        <h2>Closing Tasks</h2>

        <label>
          <input
            type="checkbox"
            checked={tasks.variances}
            onChange={() => handleCheckbox('variances')}
          />
          Review variances
        </label>

        <label>
          <input
            type="checkbox"
            checked={tasks.recap}
            onChange={() => handleCheckbox('recap')}
          />
          Send nightly recap
        </label>

        <label>
          <input
            type="checkbox"
            checked={tasks.passoff}
            onChange={() => handleCheckbox('passoff')}
          />
          Manager pass off
        </label>
      </div>

      <div className="section">
        <h2>Manager Notes</h2>

        <textarea
          placeholder="Add notes here..."
          rows="6"
          value={notes}
          onChange={(e) => setNotes(e.target.value)}
        ></textarea>
      </div>

      <div className="button-group">
        <button onClick={generateRecap}>
          Generate Recap
        </button>

        <button onClick={clearShift}>
          Clear Shift
        </button>
      </div>
    </div>
  )
}

export default App