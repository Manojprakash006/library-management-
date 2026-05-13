import totalbooks from "../../assets/total books.png";
import books from "../../assets/books.png";
import issued from "../../assets/issued books.png";
import overdue from "../../assets/overdue.png";
import totalmembers from "../../assets/total members.png";
import arrivals from "../../assets/araivals.png";
import request from "../../assets/pending.png";
import today from "../../assets/clock.png";
import { FONTS } from "../../uiconstants/constants";
import { useEffect, useMemo } from "react";
import { useSelector, useDispatch } from "react-redux";
import type { RootState, AppDispatch } from "../../store/store";
import { fetchStatCards } from "../../store/slices/dashboardSlice";

interface StatCardsData {
  totalBooks: number;
  availableBooks: number;
  issuedBooks: number;
  damagedBooks: number;
  lostBooks: number;
  overdueBooks: number;
  totalMembers: number;
  newArrivals: number;
  pendingRequests: number;
  todayIssues: number;
}

const Cards = () => {
  const dispatch = useDispatch<AppDispatch>();
  const { statCards } = useSelector((state: RootState) => state.dashboard);

  useEffect(() => {
    if (!statCards) {
      dispatch(fetchStatCards());
    }
  }, [dispatch, statCards]);

  const cardData = useMemo(() => {
    const data: StatCardsData | null = statCards;
    return [
      {
        title: "Total Books",
        value: data?.totalBooks ?? 0,
        icon: totalbooks,
        bg: "bg-blue-50",
      },
      {
        title: "Available Books",
        value: data?.availableBooks ?? 0,
        icon: books,
        bg: "bg-green-50",
      },
      {
        title: "Issued Books",
        value: data?.issuedBooks ?? 0,
        icon: issued,
        bg: "bg-orange-50",
      },
      {
        title: "Overdue Books",
        value: data?.overdueBooks ?? 0,
        icon: overdue,
        bg: "bg-red-50",
      },
      {
        title: "Damaged Books",
        value: data?.damagedBooks ?? 0,
        icon: totalbooks,
        bg: "bg-orange-50",
      },
      {
        title: "Lost Books",
        value: data?.lostBooks ?? 0,
        icon: issued,
        bg: "bg-red-100",
      },
      {
        title: "Total Members",
        value: data?.totalMembers ?? 0,
        icon: totalmembers,
        bg: "bg-purple-50",
      },
      {
        title: "New Arrivals",
        value: data?.newArrivals ?? 0,
        icon: arrivals,
        bg: "bg-indigo-50",
      },
      {
        title: "Pending Requests",
        value: data?.pendingRequests ?? 0,
        icon: request,
        bg: "bg-yellow-50",
      },
      {
        title: "Today's Issues",
        value: data?.todayIssues ?? 0,
        icon: today,
        bg: "bg-pink-50",
      },
    ];
  }, [statCards]);

  return (
    <div className="w-full px-2 mt-4">
      <div
        className="
          grid gap-4
          grid-cols-2
          sm:grid-cols-3
          lg:grid-cols-4
        "
      >
        {cardData.map((card, index) => (
          <div
            key={index}
            className="bg-white rounded-xl shadow-lg p-4 flex items-center justify-between">
            <div>
              <p style={{ ...FONTS.cards }}>{card.title}</p>
              <p style={{ ...FONTS.cards.cardsnumbers }}>{card.value}</p>
            </div>
            <div
              className={`${card.bg} p-3 rounded-lg flex items-center justify-center`}
            >
              <img src={card.icon} alt={card.title} className="h-7 w-7" />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Cards;
