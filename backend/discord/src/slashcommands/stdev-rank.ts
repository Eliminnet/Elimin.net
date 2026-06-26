import {
	ApplicationIntegrationType,
	ChatInputCommandInteraction,
	EmbedBuilder,
	InteractionContextType,
	SlashCommandBuilder,
} from "discord.js";
import { getRank } from "../api/getRank";
import { setDefaults, setUser } from "../shared/embed";

export default {
	data: new SlashCommandBuilder()
		.setName("stdev-rank")
		.setDescription("Calculate what rank you would be with a given spp value")
		.setIntegrationTypes([
			ApplicationIntegrationType.UserInstall,
			ApplicationIntegrationType.GuildInstall,
		])
		.setContexts([
			InteractionContextType.Guild,
			InteractionContextType.BotDM,
			InteractionContextType.PrivateChannel,
		])
		.addIntegerOption((option) =>
			option
				.setName("spp")
				.setDescription("Standard deviated pp")
				.setRequired(true),
		),

	async execute(interaction: ChatInputCommandInteraction) {
		const spp = interaction.options.getInteger("spp", true);

		const apiUser = await getRank("spp", spp);

		const embed = setUser(
			setDefaults(new EmbedBuilder(), interaction.commandName),
			apiUser,
		);

		embed.setDescription(
			`With **${spp}spp**, your rank on the standard deviated leaderboards would be **#${apiUser.ranks.spp.rank}**, currently held by **${apiUser.details.username}** with **${apiUser.ranks.spp.pp.toFixed()}spp**`,
		);

		await interaction.reply({ embeds: [embed] });
	},
};
