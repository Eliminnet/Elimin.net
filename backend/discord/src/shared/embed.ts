import { EmbedBuilder } from "discord.js";
import { User, UserCompact } from "../api/types";

export function setDefaults(embed: EmbedBuilder, command: string) {
	embed.setColor(11662591);
	embed.setFooter({
		iconURL: "https://cdn.discordapp.com/embed/avatars/0.png",
		text: command,
	});
	embed.setTimestamp(new Date(new Date().toISOString()));
	return embed;
}

export function setUser(embed: EmbedBuilder, user: User | UserCompact) {
	embed.setAuthor({
		name: `${user.details.username}  \u25AA  ${Number(user.ranks.spp.pp.toFixed()).toLocaleString()}spp (#${user.ranks.spp.rank?.toLocaleString() ?? 0})  \u25AA  ${Number(user.ranks.tpp.pp.toFixed()).toLocaleString()}tpp (#${user.ranks.tpp.rank?.toLocaleString() ?? 0})`,
		url: `https://osu.ppy.sh/users/${user.id}`,
		iconURL: `https://flagsapi.com/${user.details.country.toUpperCase()}/flat/64.png`,
	});
	embed.setThumbnail(`https://a.ppy.sh/${user.id}?.png`);
	return embed;
}
