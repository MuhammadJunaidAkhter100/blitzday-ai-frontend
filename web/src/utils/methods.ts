export const isUserLoggedIn = () => {
    const user = typeof window !== "undefined" ? localStorage.getItem("token") : false
    if (user) {
        return true;
    }

    return false;
}

export const getMeetingPlatform = (url: string) => {
    const zoomPattern = /zoom\.us\/j\/|us\d*web\.zoom\.us\/j\//;
    const meetPattern = /meet\.google\.com\//;
    const teamsPattern = /teams\.microsoft\.com\/(?:l|dl)\/(?:launcher|meetup-join)\/|teams\.live\.com\/meet\//;

    if (zoomPattern.test(url)) {
        return 'zoom';
    } else if (meetPattern.test(url)) {
        return 'meet';
    } else if (teamsPattern.test(url)) {
        return 'teams';
    }

    return null;
}

export const formatDateTime = (date: any) => {
    const months = [
        'January', 'February', 'March', 'April', 'May', 'June',
        'July', 'August', 'September', 'October', 'November', 'December'
    ];

    const month = months[date.getMonth()];
    const day = date.getDate();
    const year = date.getFullYear();

    let hours = date.getHours();
    const minutes = date.getMinutes().toString().padStart(2, '0');
    const ampm = hours >= 12 ? 'PM' : 'AM';
    hours = hours % 12 || 12; // Convert to 12-hour format

    return {
        date: `${month} ${day}, ${year}`,
        time: `${hours}:${minutes} ${ampm}`
    }
}

export const truncateText = (text: string, maxLength = 15) => {
    if (text.length > maxLength) {
        return text.slice(0, maxLength - 3) + '...';
    }

    return text;
}

export const singleMeetingTimeStampFormatter = (timestamp: number) => {
    // Convert to milliseconds
    const milliseconds = timestamp * 1000;

    // Create a Date object
    const date = new Date(milliseconds);

    // Extract date components
    const day = String(date.getDate()).padStart(2, '0');
    const month = String(date.getMonth() + 1).padStart(2, '0'); // Months are 0-based
    let hours: any = date.getHours();
    const minutes = String(date.getMinutes()).padStart(2, '0');

    // Determine AM/PM and convert to 12-hour format
    const ampm = hours >= 12 ? 'PM' : 'AM';
    hours = hours % 12;
    hours = hours ? String(hours).padStart(2, '0') : '12';

    // Return the formatted date and time
    return `${day}/${month}`;
}

export const getUserName = () => {
    const userName = localStorage.getItem("name")
    return userName;
}