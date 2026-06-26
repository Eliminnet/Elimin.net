import {
	ActionRowBuilder,
	ApplicationIntegrationType,
	ButtonBuilder,
	ButtonStyle,
	ChatInputCommandInteraction,
	EmbedBuilder,
	InteractionContextType,
	SlashCommandBuilder,
} from "discord.js";
import { getRankings } from "../api/getRankings";
import { setDefaults } from "../shared/embed";

export default {
	data: new SlashCommandBuilder()
		.setName("stdev-leaderboard")
		.setDescription("Display current stdev PP leaderboard")
		.setIntegrationTypes([
			ApplicationIntegrationType.UserInstall,
			ApplicationIntegrationType.GuildInstall,
		])
		.setContexts([
			InteractionContextType.Guild,
			InteractionContextType.BotDM,
			InteractionContextType.PrivateChannel,
		]),

	async execute(interaction: ChatInputCommandInteraction) {
		const rankings = (await getRankings("spp", 1)).slice(0, 10);

		const longestName = rankings
			.map((ranking) => ranking.value)
			.reduce((max, s) => Math.max(max, s.length), 0);
		const longestRank = rankings.length.toString().length;
		const longestSPP = rankings
			.map((ranking) => ranking.score)
			.reduce((max, s) => Math.max(max, Math.round(s).toLocaleString().length), 0);

		const embed = setDefaults(new EmbedBuilder(), interaction.commandName);
		embed
			.setAuthor({
				name: "Standard Deviated PP Leaderboard",
				url: "https://elimin.net/rankings",
			})
			.setDescription(
				rankings
					.map(
						(player, idx) =>
							`\`#${(idx + 1).toString().padStart(longestRank)}\` :flag_br:\`${player.value.padEnd(longestName, " ")} | ${Math.round(player.score).toLocaleString().padEnd(longestSPP, " ")} spp\``,
					)
					.join("\n"),
			);

		const prevBtn = new ButtonBuilder()
			.setCustomId("prev")
			.setLabel("Prev")
			.setStyle(ButtonStyle.Primary)
			.setDisabled(true);
		const nextBtn = new ButtonBuilder()
			.setCustomId("next")
			.setLabel("Next")
			.setStyle(ButtonStyle.Primary);

		const row = new ActionRowBuilder<ButtonBuilder>().addComponents(prevBtn, nextBtn);

		await interaction.reply({ embeds: [embed], components: [row] });
	},
};
