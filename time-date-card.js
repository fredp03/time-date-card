const LitElement = Object.getPrototypeOf(
  customElements.get("ha-panel-lovelace")
);
const html = LitElement.prototype.html;
const css = LitElement.prototype.css;

console.info(
  `%c TIME-DATE-CARD %c v1.0.2 `,
  "color: white; background: #555; font-weight: bold;",
  "color: white; background: #424242; font-weight: bold;"
);

class TimeDateCard extends LitElement {
  static properties = {
    hass: {},
    config: {},
    _time: { state: true },
    _date: { state: true },
  };

  static styles = css`
    @import url('https://fonts.googleapis.com/css2?family=Karla:wght@300;400;500;700&display=swap');

    :host {
      font-family: 'Karla', sans-serif;
      --card-bg: var(--ha-card-background, #424242);
      --text-color: var(--primary-text-color, #ffffff);
      --border-color: var(--divider-color, #e0e0e0);
    }

    .wrapper {
      padding: 25px;
      background: var(--card-bg);
      border-radius: 16px;
      outline: 1px var(--border-color) solid;
      outline-offset: -1px;
      display: flex;
      flex-direction: column;
      justify-content: flex-start;
      align-items: center;
      gap: 26px;
    }

    .wrapper.overlay-mode {
      mix-blend-mode: overlay;
    }

    .time {
      color: var(--text-color);
      font-size: 48px;
      font-weight: 500;
      white-space: nowrap;
    }

    .date {
      text-align: right;
      color: var(--text-color);
    }

    .date-text {
      font-size: 32px;
      font-weight: 500;
    }

    .date-suffix {
      font-size: 20px;
      font-weight: 500;
      vertical-align: super;
    }

    .error-message {
      color: #d32f2f;
      padding: 20px;
      border-radius: 4px;
      background: #ffebee;
    }
  `;

  constructor() {
    super();
    this._time = '';
    this._date = { text: '', suffix: '' };
    this._interval = null;
  }

  connectedCallback() {
    super.connectedCallback();
    this._updateDateTime();
    this._interval = setInterval(() => this._updateDateTime(), 1000);
  }

  disconnectedCallback() {
    super.disconnectedCallback();
    if (this._interval) {
      clearInterval(this._interval);
      this._interval = null;
    }
  }

  setConfig(config) {
    this.config = {
      show_seconds: false,
      time_format: '12h',
      use_overlay: false,
      ...config
    };
  }

  _updateDateTime() {
    const now = new Date();

    // Format time
    let hours = now.getHours();
    const minutes = now.getMinutes().toString().padStart(2, '0');
    const seconds = now.getSeconds().toString().padStart(2, '0');

    let timeStr = '';
    if (this.config?.time_format === '24h') {
      timeStr = `${hours.toString().padStart(2, '0')}:${minutes}`;
      if (this.config?.show_seconds) {
        timeStr += `:${seconds}`;
      }
    } else {
      const ampm = hours >= 12 ? 'PM' : 'AM';
      hours = hours % 12;
      hours = hours ? hours : 12;
      timeStr = `${hours} :${minutes}`;
      if (this.config?.show_seconds) {
        timeStr += `:${seconds}`;
      }
      timeStr += ` ${ampm}`;
    }

    // Format date
    const days = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
    const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
    const dayName = days[now.getDay()];
    const monthName = months[now.getMonth()];
    const date = now.getDate();

    // Get ordinal suffix
    let suffix = 'th';
    if (date === 1 || date === 21 || date === 31) suffix = 'st';
    else if (date === 2 || date === 22) suffix = 'nd';
    else if (date === 3 || date === 23) suffix = 'rd';

    this._time = timeStr;
    this._date = {
      text: `${dayName} ${monthName} ${date}`,
      suffix: suffix
    };
  }

  render() {
    const overlayClass = this.config.use_overlay ? 'overlay-mode' : '';
    return html`
      <div class="wrapper ${overlayClass}">
        <div class="time">${this._time}</div>
        <div class="date">
          <span class="date-text">${this._date.text}</span><sup class="date-suffix">${this._date.suffix}</sup>
        </div>
      </div>
    `;
  }

  getCardSize() {
    return 2;
  }

  static getStubConfig() {
    return {
      show_seconds: false,
      time_format: '12h'
    };
  }
}

if (!customElements.get("time-date-card")) {
  customElements.define("time-date-card", TimeDateCard);
}

window.customCards = window.customCards || [];
window.customCards.push({
  type: "time-date-card",
  name: "Time & Date Card",
  description: "A beautiful card displaying current time and date with overlay effect",
  preview: true,
});
