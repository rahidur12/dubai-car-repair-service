export type ReviewPageTag =
    | "home"
    | "al-satwa"
    | "mobile"
    | "battery"
    | "engine"
    | "maintenance"
    | "oil-change"
    | "roadside"
    | "jumeirah"
    | "ac"
    | "inspection"
    | "tyres"
    | "szr"
    | "bur-dubai"
    | "business-bay"
    | "downtown"
    | "marina";

export interface GoogleReview {
    name: string;
    rating: 5;
    badge: string;
    date: string;
    serviceTag: string;
    pages: ReviewPageTag[];
    text: string;
}

export const GOOGLE_PROFILE_URL = "https://maps.google.com/?cid=9651383983944090188";

export const googleReviews: GoogleReview[] = [
    {
        name: "Alireza Norouzi",
        rating: 5,
        badge: "Local Guide · 63 reviews",
        date: "2026-10-08",
        serviceTag: "Brake Pads & Mobile Service",
        pages: ["home", "al-satwa", "mobile"],
        text: "Needed to Change my break Pads today. It was fast, Fair and most importantly Abdulrahman and his team Done a great job. I highly recommand him and he is doing services at your home as well. They do everything in the Parking space of the mousque and you can easly say these guys have many years of expirance.",
    },
    {
        name: "Faizan Khan",
        rating: 5,
        badge: "Verified Google Review",
        date: "2025-12-06",
        serviceTag: "Car Repair & Battery",
        pages: ["home", "battery"],
        text: "Dubai Car Repair Service honestly deserves 5 stars. Their car repair and battery replacement service is super fast and very professional. What impressed me the most is that the pricing is truly reasonable with no hidden costs. The staff is very helpful and knowledgeable, and they explain everything clearly. Overall, they are trustworthy and reliable. Highly recommended for anyone looking for car repair services in Dubai!",
    },
    {
        name: "Mohammad Hasan",
        rating: 5,
        badge: "Verified Google Review",
        date: "2025-11-06",
        serviceTag: "Engine Check & Diagnostics",
        pages: ["home", "engine"],
        text: "I used Dubai Car Repair Service for my car repair and engine check, and I’m extremely impressed with their service! The team was professional, efficient, and very knowledgeable. They explained the issues clearly and completed the work quickly. If you’re in Dubai and need reliable car repair or battery services, this is the place to go. Highly recommended!",
    },
    {
        name: "Wahid",
        rating: 5,
        badge: "Verified Google Review",
        date: "2026-01-08",
        serviceTag: "Maintenance & Urgent Battery",
        pages: ["home", "maintenance", "battery"],
        text: "I regularly use Dubai Car Repair Service for my car maintenance service, and they never disappoint. The team is knowledgeable, polite, and very transparent about the work they do. Recently, I also needed an urgent car battery replacement service, and they responded on time and fixed it without any hassle. It’s hard to find an honest and professional car repair service in Dubai, but this company truly stands out.",
    },
    {
        name: "md malek",
        rating: 5,
        badge: "Local Guide · 8 reviews",
        date: "2023-10-24",
        serviceTag: "Doorstep Oil Change",
        pages: ["home", "oil-change", "mobile"],
        text: "I emergancy needed an engine oil change for my car, and DXB Car Repair offered on-the-spot support at my home. Their instant service was so good! The team arrived promptly and completed the oil change efficiently. They were very friendly and made the process hassle-free. If you're looking for easy car maintenance at your doorstep, give DXB Car Repair a call. I highly recommend them for their speedy response and top-notch service.",
    },
    {
        name: "Al Satwa Trading",
        rating: 5,
        badge: "Verified Google Review",
        date: "2026-08-13",
        serviceTag: "Battery Replacement",
        pages: ["al-satwa", "battery"],
        text: "Had a really good experience with Dubai Car Repair Service. I needed a car battery replacement in Dubai, and they made the whole process quick and easy. The staff was friendly, explained everything clearly, and got my car running again without any hassle. Would definitely recommend them.",
    },
    {
        name: "Abdul Sayan",
        rating: 5,
        badge: "Verified Google Review",
        date: "2026-01-08",
        serviceTag: "Emergency Battery & Roadside",
        pages: ["roadside", "battery", "mobile"],
        text: "I had a great experience with Dubai Car Repair Service. My car suddenly wouldn’t start, and I contacted them for help. Their team arrived quickly and handled the issue professionally. The car battery replacement service was fast, affordable, and stress-free. They also checked other basic issues and gave honest advice. If you’re looking for a reliable car repair service in Dubai with friendly staff, I would definitely recommend them.",
    },
    {
        name: "Safa safayat",
        rating: 5,
        badge: "Verified Google Review",
        date: "2024-08-17",
        serviceTag: "Home Engine Repair",
        pages: ["home", "engine", "mobile", "jumeirah"],
        text: "DXB Car Repair Company came to my house to fix my old car's engine, and I'm really happy with their service. They made it super easy for me. The mechanic was nice and explained everything clearly. They fixed my car quickly and didn't overcharge. I'm very satisfied with their work. If you need car repairs, DXB is a great choice. I highly recommend them.",
    },
    {
        name: "Vladimir Matalines",
        rating: 5,
        badge: "Verified Google Review",
        date: "2026-12-11",
        serviceTag: "General Auto Repair",
        pages: ["maintenance", "inspection", "szr"],
        text: "Full details are fixed, very good services.",
    },
    {
        name: "Md Sakib",
        rating: 5,
        badge: "Verified Google Review",
        date: "2025-11-30",
        serviceTag: "Comprehensive Car Repair",
        pages: ["al-satwa", "maintenance", "business-bay", "downtown"],
        text: "Dubai Car Repair Service provided an exceptional experience from start to finish. Their team is highly professional, well-organized, and truly committed to quality. Among all the car repair companies in Dubai, I believe this one stands out for delivering reliable, high-quality service at a very affordable price. The entire process was smooth, transparent, and handled with great care. I’m extremely satisfied with their service and would highly recommend Dubai Car Repair Service to anyone looking for trustworthy and top-notch car repair work in Dubai",
    },
    {
        name: "Muhammad Isa",
        rating: 5,
        badge: "Verified Google Review",
        date: "2025-10-20",
        serviceTag: "AC Repair & Battery",
        pages: ["ac", "battery", "mobile", "marina"],
        text: "Great experience with Dubai Car Repair Service! I called them for a car AC repair in Dubai, and they came quickly and fixed it on the spot. Prices were fair, and the mechanic really knew his stuff. Best place for car repair or battery replacement in Dubai - highly recommend!",
    },
    {
        name: "Shahariar Hosen",
        rating: 5,
        badge: "Verified Google Review",
        date: "2024-08-31",
        serviceTag: "Fast Service",
        pages: ["tyres", "oil-change", "downtown"],
        text: "Fast service, great result. Very satisfied",
    },
    {
        name: "Vivek Kumar gautam",
        rating: 5,
        badge: "Verified Google Review",
        date: "2024-08-24",
        serviceTag: "Battery Replacement",
        pages: ["battery", "roadside", "jumeirah"],
        text: "Top-notch service! My car battery was replaced in no time. Highly recommend Dubai Car Repair Service!",
    },
    {
        name: "nurul azim",
        rating: 5,
        badge: "Local Guide · 6 reviews",
        date: "2024-08-18",
        serviceTag: "Auto Repair & Maintenance",
        pages: ["tyres", "maintenance", "marina"],
        text: "Very good service thanks",
    },
    {
        name: "Mohammad Ashek",
        rating: 5,
        badge: "Verified Google Review",
        date: "2024-08-17",
        serviceTag: "Engine Service",
        pages: ["engine", "oil-change", "bur-dubai"],
        text: "Efficient and reliable! They handled my car engine service professionally. Best in Dubai.",
    },
    {
        name: "Mohammed Belal Uddin",
        rating: 5,
        badge: "Local Guide · 136 reviews",
        date: "2024-08-17",
        serviceTag: "Fast Battery Change",
        pages: ["battery", "roadside", "szr"],
        text: "Needed a battery change, and they delivered fast and quality service. Five stars! 🤩",
    },
    {
        name: "Famous Va",
        rating: 5,
        badge: "Verified Google Review",
        date: "2024-08-12",
        serviceTag: "Car Care & Repair",
        pages: ["ac", "engine", "business-bay"],
        text: "Top-notch service! My car's never been better.",
    },
    {
        name: "Towhid Mohammad",
        rating: 5,
        badge: "Verified Google Review",
        date: "2024-04-20",
        serviceTag: "Workshop & Customer Care",
        pages: ["inspection", "ac", "jumeirah"],
        text: "Very helpful and friendly staff.",
    },
    {
        name: "MD.Shehub",
        rating: 5,
        badge: "Verified Google Review",
        date: "2024-03-13",
        serviceTag: "Workshop Service",
        pages: ["al-satwa", "inspection", "bur-dubai"],
        text: "Most pleasant staff. I would recommend this garage to everyone. Many thanks.",
    },
];

/** Return matching reviews for a page tag (6 for home, 3 for service/location pages padded with verified Dubai reviews). */
export function getReviewsForPage(filterTag: ReviewPageTag): GoogleReview[] {
    const targetCount = filterTag === "home" ? 6 : 3;
    const matching = googleReviews.filter((r) => r.pages.includes(filterTag));
    if (matching.length >= targetCount) {
        return matching.slice(0, targetCount);
    }
    const fill = googleReviews.filter((r) => !matching.includes(r));
    return [...matching, ...fill].slice(0, targetCount);
}
